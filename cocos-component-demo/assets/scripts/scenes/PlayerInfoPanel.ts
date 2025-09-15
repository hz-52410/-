import { _decorator, Component, Node } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 玩家信息面板 - 显示玩家基本数据
 */
@ccclass('PlayerInfoPanel')
export class PlayerInfoPanel extends BaseComponent {
    @property(Node)
    nameText: Node = null!;

    @property(Node)
    levelText: Node = null!;

    @property(Node)
    expText: Node = null!;

    @property(Node)
    hpText: Node = null!;

    @property(Node)
    mpText: Node = null!;

    @property(Node)
    goldText: Node = null!;

    onLoad() {
        super.onLoad();
    }

    protected initDataBindings(): void {
        // 绑定玩家名称
        this.bindData('player.name', this.updatePlayerName);
        
        // 绑定玩家等级
        this.bindData('player.level', this.updatePlayerLevel);
        
        // 绑定玩家经验
        this.bindData('player.exp', this.updatePlayerExp);
        
        // 绑定玩家生命值
        this.bindData('player.hp', this.updatePlayerHp);
        
        // 绑定玩家魔法值
        this.bindData('player.mp', this.updatePlayerMp);
        
        // 绑定金币
        this.bindData('player.gold', this.updatePlayerGold);
    }

    /**
     * 更新玩家名称
     */
    private updatePlayerName(newValue: string): void {
        this.updateTextNode(this.nameText, `姓名: ${newValue}`);
    }

    /**
     * 更新玩家等级
     */
    private updatePlayerLevel(newValue: number): void {
        this.updateTextNode(this.levelText, `等级: ${newValue}`);
    }

    /**
     * 更新玩家经验
     */
    private updatePlayerExp(newValue: number): void {
        this.updateTextNode(this.expText, `经验: ${newValue}/100`);
    }

    /**
     * 更新玩家生命值
     */
    private updatePlayerHp(newValue: number): void {
        this.updateTextNode(this.hpText, `生命: ${newValue}/100`);
    }

    /**
     * 更新玩家魔法值
     */
    private updatePlayerMp(newValue: number): void {
        this.updateTextNode(this.mpText, `魔法: ${newValue}/50`);
    }

    /**
     * 更新金币
     */
    private updatePlayerGold(newValue: number): void {
        this.updateTextNode(this.goldText, `金币: ${newValue}`);
    }

    /**
     * 更新文本节点
     * @param node 节点
     * @param text 文本内容
     */
    private updateTextNode(node: Node, text: string): void {
        if (node) {
            const label = node.getComponent('cc.Label');
            if (label) {
                label.string = text;
            }
        }
    }
}