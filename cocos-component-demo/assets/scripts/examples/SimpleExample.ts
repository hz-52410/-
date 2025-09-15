import { _decorator, Component, Node, Label, Button } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 简单示例 - 演示基本的数据驱动用法
 */
@ccclass('SimpleExample')
export class SimpleExample extends BaseComponent {
    @property(Label)
    counterLabel: Label = null!;

    @property(Button)
    incrementButton: Button = null!;

    @property(Button)
    decrementButton: Button = null!;

    @property(Label)
    statusLabel: Label = null!;

    private counter: number = 0;

    onLoad() {
        super.onLoad();
        this.setupButtons();
        this.initCounter();
    }

    /**
     * 设置按钮事件
     */
    private setupButtons(): void {
        if (this.incrementButton) {
            this.incrementButton.node.on(Button.EventType.CLICK, this.increment, this);
        }
        if (this.decrementButton) {
            this.decrementButton.node.on(Button.EventType.CLICK, this.decrement, this);
        }
    }

    /**
     * 初始化计数器
     */
    private initCounter(): void {
        this.setData('counter.value', this.counter);
        this.setData('counter.status', 'ready');
    }

    protected initDataBindings(): void {
        // 绑定计数器值
        this.bindData('counter.value', this.updateCounterDisplay);
        
        // 绑定状态
        this.bindData('counter.status', this.updateStatusDisplay);
    }

    /**
     * 增加计数
     */
    private increment(): void {
        this.counter++;
        this.setData('counter.value', this.counter);
        this.updateCounterStatus();
    }

    /**
     * 减少计数
     */
    private decrement(): void {
        this.counter--;
        this.setData('counter.value', this.counter);
        this.updateCounterStatus();
    }

    /**
     * 更新计数器显示
     */
    private updateCounterDisplay(newValue: number): void {
        if (this.counterLabel) {
            this.counterLabel.string = `计数: ${newValue}`;
        }
    }

    /**
     * 更新状态显示
     */
    private updateStatusDisplay(newValue: string): void {
        if (this.statusLabel) {
            this.statusLabel.string = `状态: ${newValue}`;
        }
    }

    /**
     * 更新计数器状态
     */
    private updateCounterStatus(): void {
        let status = 'ready';
        
        if (this.counter > 10) {
            status = 'high';
        } else if (this.counter < -5) {
            status = 'low';
        } else if (this.counter === 0) {
            status = 'zero';
        }
        
        this.setData('counter.status', status);
    }
}