use tauri_plugin_log::{
    Target,
    TargetKind,
    RotationStrategy,
};

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let mut logger = tauri_plugin_log::Builder::new()
        .clear_targets()
        .level(if cfg!(debug_assertions) {
            tauri_plugin_log::log::LevelFilter::Debug
        } else {
            tauri_plugin_log::log::LevelFilter::Info
        })
        .max_file_size(5 * 1024 * 1024)
        .rotation_strategy(RotationStrategy::KeepSome(5))
        .timezone_strategy(tauri_plugin_log::TimezoneStrategy::UseLocal)
        .target(Target::new(TargetKind::LogDir {
            file_name: Some("scout-compose".to_string()),
        }));

    #[cfg(debug_assertions)]
    {
        logger = logger.target(Target::new(TargetKind::Stdout));
    }

    tauri::Builder::default()
        .plugin(logger.build())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_fs::init())
        .invoke_handler(tauri::generate_handler![greet])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}