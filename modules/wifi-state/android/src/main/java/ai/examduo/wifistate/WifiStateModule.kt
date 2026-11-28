package ai.examduo.wifistate

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.net.wifi.WifiManager
import android.os.Build
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class WifiStateModule : Module() {
  private var wifiReceiver: BroadcastReceiver? = null

  override fun definition() = ModuleDefinition {
    Name("WifiState")
    Events("onWifiStateChanged")

    AsyncFunction("getWifiEnabledAsync") {
      currentWifiEnabled()
    }

    OnStartObserving("onWifiStateChanged") {
      val context = appContext.reactContext ?: return@OnStartObserving
      if (wifiReceiver != null) return@OnStartObserving

      val receiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
          if (intent?.action != WifiManager.WIFI_STATE_CHANGED_ACTION) return
          when (intent.getIntExtra(WifiManager.EXTRA_WIFI_STATE, WifiManager.WIFI_STATE_UNKNOWN)) {
            WifiManager.WIFI_STATE_ENABLED -> emitWifiState(true)
            WifiManager.WIFI_STATE_DISABLED -> emitWifiState(false)
          }
        }
      }

      val filter = IntentFilter(WifiManager.WIFI_STATE_CHANGED_ACTION)
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
        // This protected system broadcast may be sent by the Wi-Fi system process.
        context.registerReceiver(receiver, filter, Context.RECEIVER_EXPORTED)
      } else {
        @Suppress("DEPRECATION")
        context.registerReceiver(receiver, filter)
      }
      wifiReceiver = receiver
      emitWifiState(currentWifiEnabled())
    }

    OnStopObserving("onWifiStateChanged") {
      stopWifiReceiver()
    }

    OnDestroy {
      stopWifiReceiver()
    }
  }

  @Suppress("DEPRECATION")
  private fun currentWifiEnabled(): Boolean {
    val context = appContext.reactContext ?: return false
    val wifiManager = context.applicationContext.getSystemService(Context.WIFI_SERVICE) as? WifiManager
    return wifiManager?.isWifiEnabled == true
  }

  private fun emitWifiState(enabled: Boolean) {
    sendEvent("onWifiStateChanged", mapOf("enabled" to enabled))
  }

  private fun stopWifiReceiver() {
    val context = appContext.reactContext
    val receiver = wifiReceiver
    if (context != null && receiver != null) {
      try {
        context.unregisterReceiver(receiver)
      } catch (_: IllegalArgumentException) {
        // The receiver may already be removed when Android tears down the app context.
      }
    }
    wifiReceiver = null
  }
}
