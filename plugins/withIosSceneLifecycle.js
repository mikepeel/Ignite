const { withAppDelegate, withInfoPlist } = require('expo/config-plugins');

// Expo SDK 54 still generates an application-lifecycle AppDelegate. Apps built
// with the iOS 27 SDK must adopt UIScene, or UIKit traps at launch in
// _UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption.
//
// Declaring UIApplicationSceneManifest alone is not enough: the process then
// survives, but the window created with UIScreen.main.bounds is never attached
// to the UIWindowScene and the app renders black. Window creation and
// startReactNative have to move into a SceneDelegate.
//
// SceneDelegate is appended to AppDelegate.swift so it shares the app module
// ($(PRODUCT_MODULE_NAME).SceneDelegate) without editing the Xcode project.

const MARKER = '// IGNITE_IOS_SCENE_LIFECYCLE';

const WINDOW_BLOCK = `#if os(iOS) || os(tvOS)
    window = UIWindow(frame: UIScreen.main.bounds)
    factory.startReactNative(
      withModuleName: "main",
      in: window,
      launchOptions: launchOptions)
#endif
`;

const SCENE_DELEGATE = `
${MARKER}
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard
      let windowScene = scene as? UIWindowScene,
      let appDelegate = UIApplication.shared.delegate as? AppDelegate,
      let factory = appDelegate.reactNativeFactory
    else { return }

    var launchOptions = appDelegate.launchOptions ?? [:]
    if let url = connectionOptions.urlContexts.first?.url {
      launchOptions[.url] = url
      _ = appDelegate.application(UIApplication.shared, open: url, options: [:])
    } else if let activity = connectionOptions.userActivities.first(where: {
      $0.activityType == NSUserActivityTypeBrowsingWeb
    }) {
      if let url = activity.webpageURL {
        launchOptions[.url] = url
      }
      _ = appDelegate.application(
        UIApplication.shared,
        continue: activity,
        restorationHandler: { _ in }
      )
    }

    let window = UIWindow(windowScene: windowScene)
    self.window = window
    appDelegate.window = window
    factory.startReactNative(
      withModuleName: "main",
      in: window,
      launchOptions: launchOptions.isEmpty ? nil : launchOptions
    )
  }

  func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
    guard let appDelegate = UIApplication.shared.delegate as? AppDelegate else { return }
    for context in URLContexts {
      _ = appDelegate.application(UIApplication.shared, open: context.url, options: [:])
    }
  }

  func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
    guard let appDelegate = UIApplication.shared.delegate as? AppDelegate else { return }
    _ = appDelegate.application(
      UIApplication.shared,
      continue: userActivity,
      restorationHandler: { _ in }
    )
  }

  func sceneDidBecomeActive(_ scene: UIScene) {
    UIApplication.shared.delegate?.applicationDidBecomeActive?(UIApplication.shared)
  }

  func sceneWillResignActive(_ scene: UIScene) {
    UIApplication.shared.delegate?.applicationWillResignActive?(UIApplication.shared)
  }

  func sceneWillEnterForeground(_ scene: UIScene) {
    UIApplication.shared.delegate?.applicationWillEnterForeground?(UIApplication.shared)
  }

  func sceneDidEnterBackground(_ scene: UIScene) {
    UIApplication.shared.delegate?.applicationDidEnterBackground?(UIApplication.shared)
  }
}
`;

function patchAppDelegate(contents) {
  if (contents.includes(MARKER)) {
    return contents;
  }

  if (!contents.includes(WINDOW_BLOCK)) {
    throw new Error(
      'withIosSceneLifecycle: the SDK 54 window block in AppDelegate.swift was not found. ' +
        'If Expo adopts UIScene itself, remove this plugin.'
    );
  }

  const windowAnchor = '  var window: UIWindow?\n';
  if (!contents.includes(windowAnchor)) {
    throw new Error('withIosSceneLifecycle: could not find AppDelegate.window.');
  }

  let next = contents.replace(
    windowAnchor,
    `${windowAnchor}  var launchOptions: [UIApplication.LaunchOptionsKey: Any]?\n`
  );

  next = next.replace(
    WINDOW_BLOCK,
    `    self.launchOptions = launchOptions
    // Window creation and React Native startup happen in SceneDelegate.
`
  );

  return `${next}${SCENE_DELEGATE}`;
}

function withIosSceneLifecycle(config) {
  config = withInfoPlist(config, (mod) => {
    mod.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [
          {
            UISceneConfigurationName: 'Default Configuration',
            UISceneDelegateClassName: '$(PRODUCT_MODULE_NAME).SceneDelegate',
          },
        ],
      },
    };
    return mod;
  });

  return withAppDelegate(config, (mod) => {
    if (mod.modResults.language !== 'swift') {
      throw new Error('withIosSceneLifecycle expects a Swift AppDelegate.');
    }
    mod.modResults.contents = patchAppDelegate(mod.modResults.contents);
    return mod;
  });
}

module.exports = withIosSceneLifecycle;
