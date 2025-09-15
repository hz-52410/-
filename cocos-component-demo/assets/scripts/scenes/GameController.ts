import { _decorator, Component, Node } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 游戏控制器 - 演示组件化开发和数据驱动
 */
@ccclass('GameController')
export class GameController extends BaseComponent {
    @property(Node)
    playerInfoPanel: Node = null!;

    @property(Node)
    inventoryPanel: Node = null!;

    @property(Node)
    actionPanel: Node = null!;

    // 游戏数据
    private gameData = {
        playerName: '玩家',
        playerLevel: 1,
        playerExp: 0,
        playerHp: 100,
        playerMp: 50,
        gold: 1000,
        items: [
            { id: 1, name: '生命药水', count: 5, selected: false },
            { id: 2, name: '魔法药水', count: 3, selected: false },
            { id: 3, name: '铁剑', count: 1, selected: false },
            { id: 4, name: '皮甲', count: 1, selected: false }
        ],
        isGamePaused: false,
        currentAction: 'idle'
    };

    onLoad() {
        super.onLoad();
        this.initGameData();
        this.setupEventListeners();
    }

    /**
     * 初始化游戏数据
     */
    private initGameData(): void {
        // 将游戏数据设置到数据管理器中
        this.setBatchData({
            'player.name': this.gameData.playerName,
            'player.level': this.gameData.playerLevel,
            'player.exp': this.gameData.playerExp,
            'player.hp': this.gameData.playerHp,
            'player.mp': this.gameData.playerMp,
            'player.gold': this.gameData.gold,
            'inventory.items': this.gameData.items,
            'game.paused': this.gameData.isGamePaused,
            'game.action': this.gameData.currentAction
        });
    }

    /**
     * 设置事件监听器
     */
    private setupEventListeners(): void {
        // 监听物品点击事件
        this.node.on('item-click', this.onItemClick, this);
        
        // 监听按钮点击事件
        this.node.on('button-click', this.onButtonClick, this);
    }

    onDestroy() {
        super.onDestroy();
        this.node.off('item-click', this.onItemClick, this);
        this.node.off('button-click', this.onButtonClick, this);
    }

    /**
     * 物品点击事件处理
     * @param itemData 物品数据
     * @param index 索引
     */
    private onItemClick(itemData: any, index: number): void {
        console.log(`点击了物品: ${itemData.name}, 索引: ${index}`);
        
        // 更新物品选中状态
        this.gameData.items[index].selected = !this.gameData.items[index].selected;
        this.setData('inventory.items', this.gameData.items);
    }

    /**
     * 按钮点击事件处理
     * @param action 动作类型
     */
    private onButtonClick(action: string): void {
        console.log(`执行动作: ${action}`);
        
        switch (action) {
            case 'level-up':
                this.levelUp();
                break;
            case 'use-item':
                this.useSelectedItem();
                break;
            case 'pause-game':
                this.togglePause();
                break;
            case 'attack':
                this.performAttack();
                break;
            case 'heal':
                this.performHeal();
                break;
        }
    }

    /**
     * 升级
     */
    private levelUp(): void {
        this.gameData.playerLevel++;
        this.gameData.playerExp = 0;
        this.gameData.playerHp = Math.min(100, this.gameData.playerHp + 20);
        this.gameData.playerMp = Math.min(50, this.gameData.playerMp + 10);
        
        this.setBatchData({
            'player.level': this.gameData.playerLevel,
            'player.exp': this.gameData.playerExp,
            'player.hp': this.gameData.playerHp,
            'player.mp': this.gameData.playerMp
        });
        
        console.log(`升级到 ${this.gameData.playerLevel} 级！`);
    }

    /**
     * 使用选中的物品
     */
    private useSelectedItem(): void {
        const selectedItem = this.gameData.items.find(item => item.selected);
        if (!selectedItem) {
            console.log('没有选中任何物品');
            return;
        }

        if (selectedItem.count > 0) {
            selectedItem.count--;
            if (selectedItem.count === 0) {
                // 移除物品
                const index = this.gameData.items.indexOf(selectedItem);
                this.gameData.items.splice(index, 1);
            }
            
            // 根据物品类型产生效果
            if (selectedItem.name.includes('生命药水')) {
                this.gameData.playerHp = Math.min(100, this.gameData.playerHp + 30);
                this.setData('player.hp', this.gameData.playerHp);
            } else if (selectedItem.name.includes('魔法药水')) {
                this.gameData.playerMp = Math.min(50, this.gameData.playerMp + 20);
                this.setData('player.mp', this.gameData.playerMp);
            }
            
            this.setData('inventory.items', this.gameData.items);
            console.log(`使用了 ${selectedItem.name}`);
        }
    }

    /**
     * 切换暂停状态
     */
    private togglePause(): void {
        this.gameData.isGamePaused = !this.gameData.isGamePaused;
        this.setData('game.paused', this.gameData.isGamePaused);
        console.log(`游戏${this.gameData.isGamePaused ? '暂停' : '继续'}`);
    }

    /**
     * 执行攻击
     */
    private performAttack(): void {
        this.gameData.currentAction = 'attack';
        this.setData('game.action', this.gameData.currentAction);
        
        // 模拟攻击效果
        setTimeout(() => {
            this.gameData.currentAction = 'idle';
            this.setData('game.action', this.gameData.currentAction);
        }, 1000);
        
        console.log('执行攻击！');
    }

    /**
     * 执行治疗
     */
    private performHeal(): void {
        if (this.gameData.playerMp >= 10) {
            this.gameData.playerMp -= 10;
            this.gameData.playerHp = Math.min(100, this.gameData.playerHp + 25);
            
            this.setBatchData({
                'player.hp': this.gameData.playerHp,
                'player.mp': this.gameData.playerMp
            });
            
            console.log('执行治疗！');
        } else {
            console.log('魔法值不足！');
        }
    }

    /**
     * 获取游戏数据（供外部访问）
     */
    public getGameData(): any {
        return this.gameData;
    }
}