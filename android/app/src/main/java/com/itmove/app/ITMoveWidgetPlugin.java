package com.itmove.app;

import android.content.Context;
import android.content.SharedPreferences;
import android.appwidget.AppWidgetManager;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.JSObject;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.TimeZone;

@CapacitorPlugin(name = "ITMoveWidget")
public class ITMoveWidgetPlugin extends Plugin {
    @PluginMethod public void updateWidgetData(PluginCall call) {
        Context context = getContext();
        SharedPreferences p = context.getSharedPreferences(ITMoveWidgetProvider.PREFS, Context.MODE_PRIVATE);
        SharedPreferences.Editor e = p.edit();

        Integer water = call.getInt("waterMl");
        Integer movement = call.getInt("movementCount");
        Integer movementGoal = call.getInt("movementGoal");
        Integer streak = call.getInt("streakCount");
        String title = call.getString("reminderTitle");
        String nextAt = call.getString("nextReminderAt");

        if (water != null) {
            String today = new java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.getDefault()).format(new java.util.Date());
            e.putInt("water", Math.max(0, water)).putString("waterDate", today);
        }
        if (movement != null) e.putInt("completed", Math.max(0, movement));
        if (movementGoal != null) e.putInt("goal", Math.max(1, movementGoal));
        if (streak != null) e.putInt("streak", Math.max(0, streak));
        if (title != null) {
            String cleaned = title.replaceFirst("(?i)^waktunya\\s+", "").trim();
            if (!cleaned.isEmpty()) e.putString("exerciseName", cleaned);
        }
        if (nextAt != null && !nextAt.isEmpty()) {
            try {
                SimpleDateFormat parser = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'", java.util.Locale.US);
                parser.setTimeZone(TimeZone.getTimeZone("UTC"));
                Date target = parser.parse(nextAt);
                long seconds = Math.max(0, ((target == null ? System.currentTimeMillis() : target.getTime()) - System.currentTimeMillis()) / 1000L);
                e.putInt("countdownSeconds", (int)Math.min(Integer.MAX_VALUE, seconds));
            } catch (Exception ignored) { }
        }
        e.apply();
        ITMoveWidgetProvider.updateAll(context);
        JSObject result = new JSObject(); result.put("updated", true); call.resolve(result);
    }

    // Kept for compatibility with the newer widget bridge.
    @PluginMethod public void updateWidget(PluginCall call) {
        SharedPreferences p = getContext().getSharedPreferences(ITMoveWidgetProvider.PREFS, Context.MODE_PRIVATE);
        SharedPreferences.Editor e = p.edit();
        if (call.getInt("completed") != null) e.putInt("completed", Math.max(0, call.getInt("completed")));
        if (call.getInt("goal") != null) e.putInt("goal", Math.max(1, call.getInt("goal")));
        if (call.getInt("streak") != null) e.putInt("streak", Math.max(0, call.getInt("streak")));
        if (call.getInt("countdownSeconds") != null) e.putInt("countdownSeconds", Math.max(0, call.getInt("countdownSeconds")));
        if (call.getString("exerciseName") != null) e.putString("exerciseName", call.getString("exerciseName"));
        e.apply(); ITMoveWidgetProvider.updateAll(getContext()); call.resolve();
    }

    @PluginMethod public void consumeWidgetAction(PluginCall call) {
        SharedPreferences prefs = getContext().getSharedPreferences(ITMoveWidgetProvider.LEGACY_PREFS, Context.MODE_PRIVATE);
        String action = prefs.getString("pendingAction", "");
        prefs.edit().remove("pendingAction").apply();
        JSObject result = new JSObject(); result.put("action", action); call.resolve(result);
    }

    @PluginMethod public void consumeWidgetWaterAdd(PluginCall call) {
        SharedPreferences prefs = getContext().getSharedPreferences(ITMoveWidgetProvider.LEGACY_PREFS, Context.MODE_PRIVATE);
        int amount = prefs.getInt("pendingWaterAdd", 0);
        prefs.edit().putInt("pendingWaterAdd", 0).apply();
        JSObject result = new JSObject(); result.put("amount", amount); call.resolve(result);
    }
}
