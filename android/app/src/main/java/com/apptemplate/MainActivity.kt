package com.apptemplate

import android.content.Context
import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.facebook.react.modules.i18nmanager.I18nUtil

class MainActivity : ReactActivity() {

  override fun onCreate(savedInstanceState: Bundle?) {
    // Default fresh installs to Persian (RTL) once without overriding later user choices.
    val prefs = getSharedPreferences("app_template_prefs", Context.MODE_PRIVATE)
    if (!prefs.getBoolean("rtl_initialized", false)) {
      I18nUtil.getInstance().allowRtl(applicationContext, true)
      I18nUtil.getInstance().forceRtl(applicationContext, true)
      prefs.edit().putBoolean("rtl_initialized", true).apply()
    }
    super.onCreate(null)
  }

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  override fun getMainComponentName(): String = "AppTemplate"

  /**
   * Returns the instance of the [ReactActivityDelegate].
   */
  override fun createReactActivityDelegate(): ReactActivityDelegate =
      DefaultReactActivityDelegate(this, mainComponentName)
}
