const { withPodfile, withXcodeProject } = require('expo/config-plugins');

const DEFAULT_DEPLOYMENT_TARGET = '15.1';
const MARKER = 'IGNITE_MIN_IOS_DEPLOYMENT_TARGET';

function compareVersions(a, b) {
  const left = String(a).split('.').map((part) => Number(part) || 0);
  const right = String(b).split('.').map((part) => Number(part) || 0);
  const length = Math.max(left.length, right.length);
  for (let i = 0; i < length; i += 1) {
    const delta = (left[i] || 0) - (right[i] || 0);
    if (delta !== 0) {
      return delta;
    }
  }
  return 0;
}

function raiseDeploymentTarget(buildSettings, deploymentTarget) {
  const current = buildSettings.IPHONEOS_DEPLOYMENT_TARGET;
  if (!current || compareVersions(current, deploymentTarget) < 0) {
    buildSettings.IPHONEOS_DEPLOYMENT_TARGET = deploymentTarget;
  }
}

function withRaisedXcodeDeploymentTarget(config, deploymentTarget) {
  return withXcodeProject(config, (config) => {
    const configurations = config.modResults.pbxXCBuildConfigurationSection();
    for (const key of Object.keys(configurations)) {
      const buildSettings = configurations[key]?.buildSettings;
      if (buildSettings) {
        raiseDeploymentTarget(buildSettings, deploymentTarget);
      }
    }
    return config;
  });
}

function withRaisedPodDeploymentTarget(config, deploymentTarget) {
  return withPodfile(config, (config) => {
    if (config.modResults.contents.includes(MARKER)) {
      return config;
    }

    const hook = `
    # ${MARKER}
    ignite_min_ios = '${deploymentTarget}'
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |pod_config|
        current = pod_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET']
        if current.nil? || Gem::Version.new(current.to_s) < Gem::Version.new(ignite_min_ios)
          pod_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = ignite_min_ios
        end
      end
    end
    installer.pods_project.build_configurations.each do |pod_config|
      current = pod_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET']
      if current.nil? || Gem::Version.new(current.to_s) < Gem::Version.new(ignite_min_ios)
        pod_config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = ignite_min_ios
      end
    end
`;

    if (config.modResults.contents.includes('post_install do |installer|')) {
      config.modResults.contents = config.modResults.contents.replace(
        'post_install do |installer|',
        `post_install do |installer|\n${hook}`
      );
    } else {
      config.modResults.contents += `\npost_install do |installer|\n${hook}\nend\n`;
    }

    return config;
  });
}

function withIosPodDeploymentTarget(config, props = {}) {
  const deploymentTarget = props.deploymentTarget || DEFAULT_DEPLOYMENT_TARGET;
  config = withRaisedXcodeDeploymentTarget(config, deploymentTarget);
  config = withRaisedPodDeploymentTarget(config, deploymentTarget);
  return config;
}

module.exports = withIosPodDeploymentTarget;
