/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（高林综合征 Gorlin · 小高林宝 GorlinPal · Issue #145）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（gorlin-workbench-main）。
 * `API_PREFIX` 必须为包名 slug（gorlin-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'gorlin-workbench-main'
export const PACKAGE_NAME = '@xyb-community/gorlin-workbench'
export const API_PREFIX = 'gorlin'
export const HOME_DIR = 'gorlin'
export const DB_FILE = 'gorlin_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7879
