import { _decorator, Component, Node } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 操作面板 - 显示游戏操作按钮
 */
@ccclass('ActionPanel')
export class ActionPanel extends BaseComponent {
    @property(Node)
    attackButton: Node = null!;

    @property(Node)
    healButton: Node = null!;

    @property(Node)
    levelUpButton: Node = null!;

    @property(Node)
    useItemButton: Node = null!;

    @property(Node)
    pauseButton: Node = null!;

    @property(Node)
    actionText: Node = null!;

    onLoad() {
        super.onLoad();
        this.setupButtonEvents();
    }

    protected initDataBindings(): void {
        // 绑定游戏状态
        this.bindData('game.paused', this.updatePauseButton);
        this.bindData('game.action', this.updateActionText);
        
        // 绑定玩家数据以控制按钮状态
        this.bindData('player.hp', this.updateButtonStates);
        this.bindData('player.mp', this.updateButtonStates);
        this.bindData('player.exp', this.updateButtonStates);
        this.bindData('inventory.items', this.updateButtonStates);
    }

    /**
     * 设置按钮事件
     */
    private setupButtonEvents(): void {
        if (this.attackButton) {
            this.attackButton.on('click', () => this.emitAction('attack'));
        }
        if (this.healButton) {
            this.healButton.on('click', () => this.emitAction('heal'));
        }
        if (this.levelUpButton) {
            this.levelUpButton.on('click', () => this.emitAction('level-up'));
        }
        if (this.useItemButton) {
            this.useItemButton.on('click', () => this.emitAction('use-item'));
        }
        if (this.pauseButton) {
            this.pauseButton.on('click', () => this.emitAction('pause-game'));
        }
    }

    /**
     * 发出动作事件
     * @param action 动作类型
     */
    private emitAction(action: string): void {
        this.node.emit('button-click', action);
    }

    /**
     * 更新暂停按钮
     */
    private updatePauseButton(newValue: boolean): void {
        this.updateButtonText(this.pauseButton, newValue ? '继续游戏' : '暂停游戏');
    }

    /**
     * 更新动作文本
     */
    private updateActionText(newValue: string): void {
        this.updateTextNode(this.actionText, `当前动作: ${newValue}`);
    }

    /**
     * 更新按钮状态
     */
    private updateButtonStates(): void {
        const hp = this.getData('player.hp') || 0;
        const mp = this.getData('player.mp') || 0;
        const exp = this.getData('player.exp') || 0;
        const items = this.getData('inventory.items') || [];

        // 更新治疗按钮状态
        this.updateButtonEnabled(this.healButton, mp >= 10);
        
        // 更新升级按钮状态
        this.updateButtonEnabled(this.levelUpButton, exp >= 100);
        
        // 更新使用物品按钮状态
        const hasSelectedItem = items.some((item: any) => item.selected && item.count > 0);
        this.updateButtonEnabled(this.useItemButton, hasSelectedItem);
    }

    /**
     * 更新按钮启用状态
     * @param buttonNode 按钮节点
     * @param enabled 是否启用
     */
    private updateButtonEnabled(buttonNode: Node, enabled: boolean): void {
        if (buttonNode) {
            const button = buttonNode.getComponent('cc.Button');
            if (button) {
                button.interactable = enabled;
            }
            
            // 更新按钮透明度
            const opacity = enabled ? 255 : 128;
            buttonNode.getComponent('cc.UIOpacity')?.setOpacity(opacity);
        }
    }

    /**
     * 更新按钮文本
     * @param buttonNode 按钮节点
     * @param text 文本内容
     */
    private updateButtonText(buttonNode: Node, text: string): void {
        if (buttonNode) {
            const label = buttonNode.getComponentInChildren('cc.Label');
            if (label) {
                label.string = text;
            }
        }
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