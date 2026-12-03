package com.dathalex.emanu;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Brotito habla sin esperar a que el niño toque la pantalla
        getBridge().getWebView().getSettings().setMediaPlaybackRequiresUserGesture(false);
    }
}
