import React
import UIKit

@main
class AppDelegate: UIResponder, UIApplicationDelegate {
  func application(
    _ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
  ) -> Bool {
    // Default fresh installs to Persian (RTL) once without overriding later user choices.
    let defaults = UserDefaults.standard
    let initKey = "app_template_rtl_initialized"
    if !defaults.bool(forKey: initKey) {
      RCTI18nUtil.sharedInstance().allowRTL(true)
      RCTI18nUtil.sharedInstance().forceRTL(true)
      defaults.set(true, forKey: initKey)
    }
    return true
  }
}
