package com.itmove.app;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.SystemClock;
import android.widget.RemoteViews;
import android.widget.Toast;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

public class ITMoveWidgetProvider extends AppWidgetProvider {
    public static final String PREFS = "itmove_home_widget";
    public static final String LEGACY_PREFS = "itmove_widget";
    public static final String ACTION_ADD_WATER = "com.itmove.app.widget.ADD_WATER";
    public static final String ACTION_REFRESH = "com.itmove.app.widget.REFRESH";
    public static final String ACTION_REST = "com.itmove.app.widget.REST";
    public static final String ACTION_BREATHE = "com.itmove.app.widget.BREATHE";
    public static final String ACTION_OPEN = "com.itmove.app.widget.OPEN";

    @Override public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        for (int id : ids) updateOne(context, manager, id);
    }

    public static void updateAll(Context context) {
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        int[] ids = manager.getAppWidgetIds(new ComponentName(context, ITMoveWidgetProvider.class));
        for (int id : ids) updateOne(context, manager, id);
    }

    private static PendingIntent broadcast(Context c, String action, int code) {
        Intent i = new Intent(c, ITMoveWidgetProvider.class).setAction(action);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static PendingIntent openApp(Context c, String action, int code) {
        Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (ACTION_REST.equals(action)) i.putExtra("itmove_widget_action", "eye");
        else if (ACTION_BREATHE.equals(action)) i.putExtra("itmove_widget_action", "breath");
        return PendingIntent.getActivity(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void updateOne(Context context, AppWidgetManager manager, int id) {
        SharedPreferences p = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String today = new SimpleDateFormat("yyyy-MM-dd", Locale.getDefault()).format(new Date());
        if (!today.equals(p.getString("waterDate", ""))) {
            p.edit().putInt("water", 0).putString("waterDate", today).apply();
        }
        int water = p.getInt("water", 0);
        int completed = p.getInt("completed", 0);
        int goal = Math.max(1, p.getInt("goal", 2));
        int streak = p.getInt("streak", 0);
        int countdown = Math.max(0, p.getInt("countdownSeconds", 14 * 60 + 46));
        String exercise = p.getString("exerciseName", "squat");
        int waterPct = Math.min(100, Math.round(water * 100f / 2000f));
        int movePct = Math.min(100, Math.round(completed * 100f / goal));
        String time = new SimpleDateFormat("HH.mm", Locale.getDefault()).format(new Date());

        RemoteViews v = new RemoteViews(context.getPackageName(), R.layout.widget_it_move);
        v.setTextViewText(R.id.widget_update, "⟳  Update " + time);
        v.setTextViewText(R.id.widget_exercise, "Waktunya " + exercise.toLowerCase(Locale.getDefault()));
        v.setChronometer(R.id.widget_countdown, SystemClock.elapsedRealtime() + countdown * 1000L, "Gerak dalam %s", true);
        if (android.os.Build.VERSION.SDK_INT >= 24) v.setChronometerCountDown(R.id.widget_countdown, true);
        v.setTextViewText(R.id.widget_move_value, completed + " / " + goal + " latihan selesai");
        v.setTextViewText(R.id.widget_move_percent, movePct + "%");
        v.setProgressBar(R.id.widget_move_progress, 100, movePct, false);
        v.setTextViewText(R.id.widget_water_value, water + " / 2000 ml");
        v.setTextViewText(R.id.widget_water_percent, waterPct + "%");
        v.setProgressBar(R.id.widget_water_progress, 100, waterPct, false);
        v.setTextViewText(R.id.widget_streak, streak + " hari streak");
        v.setTextViewText(R.id.widget_streak_subtitle, streak > 0 ? "Pertahankan kebiasaan baikmu!" : "Ayo mulai streak-mu!");

        v.setOnClickPendingIntent(R.id.widget_update, broadcast(context, ACTION_REFRESH, id * 10 + 1));
        v.setOnClickPendingIntent(R.id.widget_add_water, broadcast(context, ACTION_ADD_WATER, id * 10 + 2));
        v.setOnClickPendingIntent(R.id.widget_rest, broadcast(context, ACTION_REST, id * 10 + 3));
        v.setOnClickPendingIntent(R.id.widget_breathe, broadcast(context, ACTION_BREATHE, id * 10 + 4));
        v.setOnClickPendingIntent(R.id.widget_open, openApp(context, ACTION_OPEN, id * 10 + 5));
        v.setOnClickPendingIntent(R.id.widget_hero, openApp(context, ACTION_OPEN, id * 10 + 6));
        manager.updateAppWidget(id, v);
    }

    @Override public void onReceive(Context context, Intent intent) {
        super.onReceive(context, intent);
        if (intent == null || intent.getAction() == null) return;
        String action = intent.getAction();
        SharedPreferences p = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        SharedPreferences legacy = context.getSharedPreferences(LEGACY_PREFS, Context.MODE_PRIVATE);

        if (ACTION_ADD_WATER.equals(action)) {
            String today = new SimpleDateFormat("yyyy-MM-dd", Locale.getDefault()).format(new Date());
            int previous = today.equals(p.getString("waterDate", "")) ? p.getInt("water", 0) : 0;
            int updated = Math.min(2000, previous + 250);
            p.edit().putInt("water", updated).putString("waterDate", today).apply();
            legacy.edit().putInt("pendingWaterAdd", legacy.getInt("pendingWaterAdd", 0) + 250)
                    .putString("pendingAction", "water").apply();
            Toast.makeText(context, "+250 ml dicatat", Toast.LENGTH_SHORT).show();
            launchApp(context, null);
        } else if (ACTION_REST.equals(action)) {
            legacy.edit().putString("pendingAction", "eye").apply();
            launchApp(context, "eye");
        } else if (ACTION_BREATHE.equals(action)) {
            legacy.edit().putString("pendingAction", "breath").apply();
            launchApp(context, "breath");
        } else if (ACTION_OPEN.equals(action)) {
            launchApp(context, null);
        }
        updateAll(context);
    }

    private static void launchApp(Context context, String action) {
        Intent launch = new Intent(context, MainActivity.class)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        if (action != null) launch.putExtra("itmove_widget_action", action);
        context.startActivity(launch);
    }
}
