import { _decorator, Component, Node, Label, Button, ProgressBar } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 高级示例 - 演示复杂的数据驱动场景
 */
@ccclass('AdvancedExample')
export class AdvancedExample extends BaseComponent {
    @property(Label)
    playerNameLabel: Label = null!;

    @property(ProgressBar)
    healthBar: ProgressBar = null!;

    @property(ProgressBar)
    manaBar: ProgressBar = null!;

    @property(Label)
    levelLabel: Label = null!;

    @property(Button)
    attackButton: Button = null!;

    @property(Button)
    healButton: Button = null!;

    @property(Label)
    logLabel: Label = null!;

    private playerData = {
        name: '勇者',
        level: 1,
        exp: 0,
        maxExp: 100,
        hp: 100,
        maxHp: 100,
        mp: 50,
        maxMp: 50,
        attack: 20,
        defense: 10
    };

    private gameLog: string[] = [];

    onLoad() {
        super.onLoad();
        this.setupButtons();
        this.initPlayerData();
    }

    /**
     * 设置按钮事件
     */
    private setupButtons(): void {
        if (this.attackButton) {
            this.attackButton.node.on(Button.EventType.CLICK, this.performAttack, this);
        }
        if (this.healButton) {
            this.healButton.node.on(Button.EventType.CLICK, this.performHeal, this);
        }
    }

    /**
     * 初始化玩家数据
     */
    private initPlayerData(): void {
        this.setBatchData({
            'player.name': this.playerData.name,
            'player.level': this.playerData.level,
            'player.exp': this.playerData.exp,
            'player.maxExp': this.playerData.maxExp,
            'player.hp': this.playerData.hp,
            'player.maxHp': this.playerData.maxHp,
            'player.mp': this.playerData.mp,
            'player.maxMp': this.playerData.maxMp,
            'player.attack': this.playerData.attack,
            'player.defense': this.playerData.defense
        });
    }

    protected initDataBindings(): void {
        // 绑定玩家基本信息
        this.bindData('player.name', this.updatePlayerName);
        this.bindData('player.level', this.updateLevel);
        
        // 绑定生命值相关数据
        this.bindData('player.hp', this.updateHealthDisplay);
        this.bindData('player.maxHp', this.updateHealthDisplay);
        
        // 绑定魔法值相关数据
        this.bindData('player.mp', this.updateManaDisplay);
        this.bindData('player.maxMp', this.updateManaDisplay);
        
        // 绑定经验值
        this.bindData('player.exp', this.checkLevelUp);
        this.bindData('player.maxExp', this.checkLevelUp);
    }

    /**
     * 更新玩家名称
     */
    private updatePlayerName(newValue: string): void {
        if (this.playerNameLabel) {
            this.playerNameLabel.string = newValue;
        }
    }

    /**
     * 更新等级显示
     */
    private updateLevel(newValue: number): void {
        if (this.levelLabel) {
            this.levelLabel.string = `等级: ${newValue}`;
        }
    }

    /**
     * 更新生命值显示
     */
    private updateHealthDisplay(): void {
        const hp = this.getData('player.hp');
        const maxHp = this.getData('player.maxHp');
        
        if (this.healthBar) {
            this.healthBar.progress = hp / maxHp;
        }
        
        this.addLog(`生命值: ${hp}/${maxHp}`);
    }

    /**
     * 更新魔法值显示
     */
    private updateManaDisplay(): void {
        const mp = this.getData('player.mp');
        const maxMp = this.getData('player.maxMp');
        
        if (this.manaBar) {
            this.manaBar.progress = mp / maxMp;
        }
        
        this.addLog(`魔法值: ${mp}/${maxMp}`);
    }

    /**
     * 检查升级
     */
    private checkLevelUp(): void {
        const exp = this.getData('player.exp');
        const maxExp = this.getData('player.maxExp');
        
        if (exp >= maxExp) {
            this.levelUp();
        }
    }

    /**
     * 执行攻击
     */
    private performAttack(): void {
        const mp = this.getData('player.mp');
        const attackCost = 5;
        
        if (mp >= attackCost) {
            const newMp = mp - attackCost;
            this.setData('player.mp', newMp);
            
            const attack = this.getData('player.attack');
            const damage = attack + Math.floor(Math.random() * 10);
            
            this.addLog(`攻击造成 ${damage} 点伤害！消耗 ${attackCost} 点魔法值`);
        } else {
            this.addLog('魔法值不足，无法攻击！');
        }
    }

    /**
     * 执行治疗
     */
    private performHeal(): void {
        const mp = this.getData('player.mp');
        const hp = this.getData('player.hp');
        const maxHp = this.getData('player.maxHp');
        const healCost = 10;
        
        if (mp >= healCost && hp < maxHp) {
            const newMp = mp - healCost;
            const healAmount = 30;
            const newHp = Math.min(maxHp, hp + healAmount);
            
            this.setData('player.mp', newMp);
            this.setData('player.hp', newHp);
            
            this.addLog(`治疗恢复了 ${healAmount} 点生命值！消耗 ${healCost} 点魔法值`);
        } else if (mp < healCost) {
            this.addLog('魔法值不足，无法治疗！');
        } else {
            this.addLog('生命值已满，无需治疗！');
        }
    }

    /**
     * 升级
     */
    private levelUp(): void {
        const currentLevel = this.getData('player.level');
        const newLevel = currentLevel + 1;
        const newExp = 0;
        const newMaxExp = this.getData('player.maxExp') + 50;
        
        // 升级时恢复生命值和魔法值
        const newHp = this.getData('player.maxHp');
        const newMp = this.getData('player.maxMp');
        
        this.setBatchData({
            'player.level': newLevel,
            'player.exp': newExp,
            'player.maxExp': newMaxExp,
            'player.hp': newHp,
            'player.mp': newMp
        });
        
        this.addLog(`恭喜！升级到 ${newLevel} 级！生命值和魔法值已恢复！`);
    }

    /**
     * 添加日志
     */
    private addLog(message: string): void {
        const timestamp = new Date().toLocaleTimeString();
        this.gameLog.push(`[${timestamp}] ${message}`);
        
        // 只保留最近10条日志
        if (this.gameLog.length > 10) {
            this.gameLog.shift();
        }
        
        // 更新日志显示
        if (this.logLabel) {
            this.logLabel.string = this.gameLog.join('\n');
        }
    }
}