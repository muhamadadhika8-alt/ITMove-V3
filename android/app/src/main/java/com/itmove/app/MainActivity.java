package com.itmove.app;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override public void onCreate(android.os.Bundle savedInstanceState) {
        registerPlugin(ITMoveWidgetPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
