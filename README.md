# 减少装饰动画 · dsh-astra-calm

通过可撤销的静态样式减少 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 中持续播放的装饰动画，降低渲染器与 GPU 的无效工作。**默认开启**。

> 社区插件，不是 DeepSeek 官方产品。它只覆盖样式，不修改 DSH 核心文件或其它插件文件。
> 从 v0.2.0 起本项目改名为 `dsh-astra-calm`（原名 `dsh-calm`）。

## 静态化内容

- 主题光晕保留颜色和位置，但不再漂移。
- 侧栏状态呼吸光保留可见，但不再持续改变亮度或发光半径。
- 隐藏侧栏运行中会话的流式闪烁装饰，运行状态转圈仍然保留。
- 标签栏仍可滚动，但去掉两端的动态渐隐遮罩。

## 安装与关闭

```text
plugin_manager install_bundle github:camik86/dsh-astra-calm
```

或：

```bash
dsh plugin --profile desktop add github:camik86/dsh-astra-calm
```

在**插件管理 → 平静 → 减少装饰动画**（或插件管理里进入 `dsh-astra-calm` 的配置）关闭开关即可立即移除覆盖，恢复原动画；停用或卸载插件也会恢复。

## 兼容性与边界

规则针对 DSH Desktop 0.3.0-rc.4 的界面类名，并已在 DSH 0.4.0-rc.1 上验证可加载（`engines.dsh`: `>=0.3.0-rc.1 <0.5.0-0`）；DSH 或其它插件升级后部分规则可能不再匹配。它不持久化计数、不访问网络、不读取会话数据；不会消除 React 更新、布局测量等其它渲染成本，因此不承诺具体提速比例。

## 许可

[MIT](LICENSE)
