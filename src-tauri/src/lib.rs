use std::sync::atomic::{AtomicBool, Ordering};
use tauri::State;

#[tauri::command]
fn toggle_pin(pinned: State<'_, AtomicBool>) -> bool {
    !pinned.fetch_xor(true, Ordering::SeqCst)
}

#[tauri::command]
fn close_widget(window: tauri::WebviewWindow) -> Result<(), String> {
    window.close().map_err(|error| error.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .manage(AtomicBool::new(false))
        .invoke_handler(tauri::generate_handler![toggle_pin, close_widget])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
