# CC Switch 配置字节跳动火山方舟 Coding Plan 指南

## 一、概述

CC Switch 是一个跨平台的桌面一体化辅助工具，用于 Claude Code、Codex、OpenCode、OpenClaw 和 Gemini CLI。本指南将帮助您配置 CC Switch 使用字节跳动火山方舟的 Coding Plan。

## 二、安装 CC Switch

### 2.1 下载安装

- 下载地址：https://github.com/farion1231/cc-switch/releases
- 下载安装包后，按照提示一路下一步即可完成安装

## 三、订阅火山方舟 Coding Plan

### 3.1 订阅套餐

- 订阅活动地址：https://www.volcengine.com/activity/codingplan
- 可选套餐：
  - Lite Plan：40.00元/月
  - Pro Plan：200.00元/月
- 按需选择适合的套餐进行订阅

### 3.2 获取 API Key

1. **新建项目**
   - 项目管理页面地址：https://console.volcengine.com/iam/resourcemanage/project
   - 在项目管理页面新建一个项目（例如命名为 CCSwitch）

2. **创建 API Key**
   - 火山方舟控制台地址：https://console.volcengine.com/ark
   - 在顶部左侧选择刚新建的项目
   - 进入：系统管理 → API Key管理 → 创建API Key
   - 创建完成后复制 API Key 备用

## 四、在 CC Switch 中配置火山方舟

### 4.1 添加供应商

1. 打开 CC Switch 主界面
2. 选中 Claude 图标后，点击添加按钮
3. 进入"添加供应商"页面，选择"Claude 供应商" → "自定义配置"

### 4.2 配置参数

继续下滑，开始配置以下参数：

#### 主要配置参数
- **供应商名称**：VolcanoArk For Coding
- **API Key**：从火山引擎后台管理界面【系统管理-API Key管理】复制的值
- **请求地址**：https://ark.cn-beijing.volces.com/api/coding

#### 可选参数（可不填写）
- **官网链接**：https://www.volcengine.com/product/ark

#### 模型参数
- **主要模型**：ark-code-latest

##### 支持的具体模型名称
除了 `ark-code-latest`，还可以配置以下具体模型：
- doubao-seed-2.0-code
- doubao-seed-2.0-pro
- doubao-seed-2.0-lite
- doubao-seed-code
- minimax-m2.5
- glm-4.7
- deepseek-v3.2
- kimi-k2.5

实时查询更多支持的模型参数请前往网关文档说明：
https://www.volcengine.com/docs/82379/2188959?lang=zh#986de428

### 4.3 完成配置

点击"添加"按钮，配置成功。

## 五、验证配置

### 5.1 打开 Claude Code

打开命令终端，输入：
```bash
claude
```

### 5.2 切换模型

在命令终端，输入：
```bash
/model
```
可以看到刚配置的模型即表示配置成功。

## 六、使用示例

配置成功后，您就可以在 Claude Code 中使用火山方舟的 Coding Plan 进行编码开发了，支持多种强大的模型。

---

**注意**：请妥善保管您的 API Key，不要泄露给他人。
