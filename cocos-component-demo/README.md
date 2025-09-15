# Cocos Creator 组件化开发与数据驱动界面更新

本项目演示了如何在 Cocos Creator 中实现组件化开发和数据驱动的界面更新机制。

## 🎯 核心特性

- **数据管理器 (DataManager)**: 实现观察者模式，支持数据变化自动通知
- **基础组件 (BaseComponent)**: 提供数据绑定功能的基础类
- **数据驱动组件**: 包括 DataText、DataButton、DataList 等
- **组件化架构**: 模块化设计，易于维护和扩展

## 📁 项目结构

```
assets/scripts/
├── core/                    # 核心系统
│   ├── DataManager.ts      # 数据管理器
│   └── BaseComponent.ts    # 基础组件类
├── components/             # UI组件
│   ├── DataText.ts        # 数据驱动文本
│   ├── DataButton.ts      # 数据驱动按钮
│   ├── DataList.ts        # 数据驱动列表
│   └── ListItem.ts        # 列表项组件
└── scenes/                # 场景控制器
    ├── GameController.ts  # 游戏主控制器
    ├── PlayerInfoPanel.ts # 玩家信息面板
    └── ActionPanel.ts     # 操作面板
```

## 🚀 快速开始

### 1. 数据管理器使用

```typescript
import { DataManager } from './core/DataManager';

const dataManager = DataManager.getInstance();

// 设置数据
dataManager.setData('player.name', '张三');
dataManager.setData('player.level', 10);

// 订阅数据变化
dataManager.subscribe('player.level', (newValue, oldValue) => {
    console.log(`等级从 ${oldValue} 提升到 ${newValue}`);
});

// 批量设置数据
dataManager.setBatchData({
    'player.hp': 100,
    'player.mp': 50,
    'player.gold': 1000
});
```

### 2. 基础组件使用

```typescript
import { BaseComponent } from './core/BaseComponent';

@ccclass('MyComponent')
export class MyComponent extends BaseComponent {
    protected initDataBindings(): void {
        // 绑定数据到更新方法
        this.bindData('player.name', this.updatePlayerName);
        this.bindData('player.level', this.updatePlayerLevel);
    }

    private updatePlayerName(newValue: string): void {
        // 更新UI显示
        this.getComponent(Label).string = newValue;
    }

    private updatePlayerLevel(newValue: number): void {
        // 更新等级显示
        this.getComponent(Label).string = `等级: ${newValue}`;
    }
}
```

### 3. 数据驱动文本组件

```typescript
// 在编辑器中设置
// dataKey: "player.name"
// format: "玩家: {value}"

// 或者通过代码设置
const dataText = this.getComponent(DataText);
dataText.setDataKey('player.level');
dataText.format = '等级: {value}';
```

### 4. 数据驱动按钮组件

```typescript
// 在编辑器中设置
// enabledDataKey: "game.paused"
// clickDataKey: "game.paused"
// clickValue: true

// 或者通过代码设置
const dataButton = this.getComponent(DataButton);
dataButton.setButtonConfig({
    enabledDataKey: 'player.mp',
    textDataKey: 'game.action',
    clickDataKey: 'game.action',
    clickValue: 'attack'
});
```

### 5. 数据驱动列表组件

```typescript
// 在编辑器中设置
// dataKey: "inventory.items"
// itemPrefab: 列表项预制体
// itemComponentName: "ListItem"

// 数据格式
const items = [
    { id: 1, name: '生命药水', count: 5, selected: false },
    { id: 2, name: '魔法药水', count: 3, selected: false }
];

dataManager.setData('inventory.items', items);
```

## 🏗️ 组件化开发最佳实践

### 1. 单一职责原则

每个组件只负责一个特定的功能：

```typescript
// ✅ 好的设计
@ccclass('HealthBar')
export class HealthBar extends BaseComponent {
    // 只负责显示生命值
}

@ccclass('ExperienceBar')
export class ExperienceBar extends BaseComponent {
    // 只负责显示经验值
}

// ❌ 不好的设计
@ccclass('PlayerUI')
export class PlayerUI extends BaseComponent {
    // 同时处理生命值、经验值、技能等多个功能
}
```

### 2. 数据与视图分离

```typescript
// ✅ 好的设计
class GameController extends BaseComponent {
    private gameData = {
        playerHp: 100,
        playerMp: 50
    };

    private updatePlayerHp(newHp: number): void {
        this.gameData.playerHp = newHp;
        this.setData('player.hp', newHp); // 数据变化自动更新UI
    }
}

// ❌ 不好的设计
class GameController extends Component {
    private updatePlayerHp(newHp: number): void {
        // 直接操作UI组件
        this.hpLabel.string = `HP: ${newHp}`;
        this.hpBar.fillRange = newHp / 100;
    }
}
```

### 3. 组件通信

```typescript
// 使用事件系统进行组件间通信
class InventoryPanel extends BaseComponent {
    onLoad() {
        // 监听物品点击事件
        this.node.on('item-click', this.onItemClick, this);
    }

    private onItemClick(itemData: any): void {
        // 处理物品点击逻辑
        this.setData('selected.item', itemData);
    }
}

class ActionPanel extends BaseComponent {
    protected initDataBindings(): void {
        // 监听选中物品变化
        this.bindData('selected.item', this.updateUseButton);
    }
}
```

### 4. 组件复用

```typescript
// 创建通用的数据驱动组件
@ccclass('DataProgressBar')
export class DataProgressBar extends BaseComponent {
    @property(ProgressBar)
    progressBar: ProgressBar = null!;

    @property
    dataKey: string = '';

    @property
    maxValue: number = 100;

    protected initDataBindings(): void {
        if (this.dataKey) {
            this.bindData(this.dataKey, this.updateProgress);
        }
    }

    private updateProgress(newValue: number): void {
        if (this.progressBar) {
            this.progressBar.progress = newValue / this.maxValue;
        }
    }
}

// 在多个地方复用
// HP条: dataKey="player.hp", maxValue=100
// MP条: dataKey="player.mp", maxValue=50
// 经验条: dataKey="player.exp", maxValue=100
```

## 🔧 高级用法

### 1. 自定义数据绑定

```typescript
@ccclass('CustomComponent')
export class CustomComponent extends BaseComponent {
    protected initDataBindings(): void {
        // 绑定多个数据到一个更新方法
        this.bindData('player.hp', this.updateHealthDisplay);
        this.bindData('player.maxHp', this.updateHealthDisplay);
    }

    private updateHealthDisplay(): void {
        const hp = this.getData('player.hp');
        const maxHp = this.getData('player.maxHp');
        const percentage = (hp / maxHp) * 100;
        
        this.healthBar.fillRange = percentage / 100;
        this.healthText.string = `${hp}/${maxHp}`;
    }
}
```

### 2. 条件数据绑定

```typescript
@ccclass('ConditionalComponent')
export class ConditionalComponent extends BaseComponent {
    protected initDataBindings(): void {
        this.bindData('player.level', this.updateVisibility);
        this.bindData('player.quests', this.updateVisibility);
    }

    private updateVisibility(): void {
        const level = this.getData('player.level');
        const quests = this.getData('player.quests') || [];
        
        // 根据条件显示/隐藏组件
        this.node.active = level >= 10 && quests.length > 0;
    }
}
```

### 3. 数据验证

```typescript
@ccclass('ValidatedComponent')
export class ValidatedComponent extends BaseComponent {
    protected initDataBindings(): void {
        this.bindData('player.gold', this.updateGoldDisplay);
    }

    private updateGoldDisplay(newValue: any): void {
        // 数据验证
        if (typeof newValue !== 'number' || newValue < 0) {
            console.warn('Invalid gold value:', newValue);
            return;
        }
        
        this.goldLabel.string = `金币: ${newValue}`;
    }
}
```

## 🎨 UI设计建议

### 1. 响应式设计

```typescript
@ccclass('ResponsiveComponent')
export class ResponsiveComponent extends BaseComponent {
    @property
    minWidth: number = 200;

    @property
    maxWidth: number = 400;

    protected initDataBindings(): void {
        this.bindData('ui.scale', this.updateScale);
    }

    private updateScale(newScale: number): void {
        const width = Math.max(this.minWidth, Math.min(this.maxWidth, 300 * newScale));
        this.node.setContentSize(width, this.node.getContentSize().height);
    }
}
```

### 2. 动画集成

```typescript
@ccclass('AnimatedComponent')
export class AnimatedComponent extends BaseComponent {
    @property(Animation)
    animation: Animation = null!;

    protected initDataBindings(): void {
        this.bindData('player.level', this.onLevelUp);
    }

    private onLevelUp(newValue: number, oldValue: number): void {
        if (newValue > oldValue) {
            // 播放升级动画
            this.animation.play('level-up');
        }
    }
}
```

## 🐛 调试技巧

### 1. 数据变化日志

```typescript
// 在 DataManager 中添加调试模式
export class DataManager {
    private debugMode: boolean = true;

    private notifyObservers(key: string, newValue: any, oldValue: any): void {
        if (this.debugMode) {
            console.log(`[DataManager] ${key}: ${oldValue} -> ${newValue}`);
        }
        // ... 原有逻辑
    }
}
```

### 2. 组件状态检查

```typescript
@ccclass('DebugComponent')
export class DebugComponent extends BaseComponent {
    onLoad() {
        super.onLoad();
        
        // 在开发模式下显示调试信息
        if (CC_DEBUG) {
            this.node.on(Node.EventType.TOUCH_END, this.onDebugClick, this);
        }
    }

    private onDebugClick(): void {
        console.log('Component Data Bindings:', this._dataBindings);
        console.log('Current Data:', this.dataManager._data);
    }
}
```

## 📚 扩展阅读

- [Cocos Creator 官方文档](https://docs.cocos.com/creator/)
- [TypeScript 官方文档](https://www.typescriptlang.org/)
- [设计模式 - 观察者模式](https://refactoring.guru/design-patterns/observer)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进这个项目！

## 📄 许可证

MIT License