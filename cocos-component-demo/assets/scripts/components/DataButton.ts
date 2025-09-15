import { _decorator, Button, Label, Sprite } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 数据驱动按钮组件
 * 根据数据变化自动更新按钮状态和文本
 */
@ccclass('DataButton')
export class DataButton extends BaseComponent {
    @property(Button)
    button: Button = null!;

    @property(Label)
    label: Label = null!;

    @property(Sprite)
    icon: Sprite = null!;

    @property
    enabledDataKey: string = ''; // 控制按钮是否可用的数据键

    @property
    textDataKey: string = ''; // 控制按钮文本的数据键

    @property
    clickDataKey: string = ''; // 点击时设置的数据键

    @property
    clickValue: any = true; // 点击时设置的值

    @property
    enabledText: string = '启用'; // 启用状态的文本

    @property
    disabledText: string = '禁用'; // 禁用状态的文本

    onLoad() {
        super.onLoad();
        if (!this.button) {
            this.button = this.getComponent(Button);
        }
        if (!this.label) {
            this.label = this.getComponentInChildren(Label);
        }
        if (!this.icon) {
            this.icon = this.getComponentInChildren(Sprite);
        }

        // 绑定点击事件
        if (this.button) {
            this.button.node.on(Button.EventType.CLICK, this.onButtonClick, this);
        }
    }

    onDestroy() {
        super.onDestroy();
        if (this.button) {
            this.button.node.off(Button.EventType.CLICK, this.onButtonClick, this);
        }
    }

    protected initDataBindings(): void {
        if (this.enabledDataKey) {
            this.bindData(this.enabledDataKey, this.updateButtonState);
        }
        if (this.textDataKey) {
            this.bindData(this.textDataKey, this.updateButtonText);
        }
    }

    /**
     * 更新按钮状态
     * @param newValue 新值
     * @param oldValue 旧值
     */
    private updateButtonState(newValue: any, oldValue: any): void {
        if (this.button) {
            this.button.interactable = Boolean(newValue);
        }
        
        // 更新文本显示
        if (this.label && !this.textDataKey) {
            this.label.string = Boolean(newValue) ? this.enabledText : this.disabledText;
        }
    }

    /**
     * 更新按钮文本
     * @param newValue 新值
     * @param oldValue 旧值
     */
    private updateButtonText(newValue: any, oldValue: any): void {
        if (this.label) {
            this.label.string = String(newValue);
        }
    }

    /**
     * 按钮点击事件
     */
    private onButtonClick(): void {
        if (this.clickDataKey) {
            this.setData(this.clickDataKey, this.clickValue);
        }
    }

    /**
     * 设置按钮配置
     * @param config 配置对象
     */
    public setButtonConfig(config: {
        enabledDataKey?: string;
        textDataKey?: string;
        clickDataKey?: string;
        clickValue?: any;
        enabledText?: string;
        disabledText?: string;
    }): void {
        if (config.enabledDataKey !== undefined) {
            this.enabledDataKey = config.enabledDataKey;
        }
        if (config.textDataKey !== undefined) {
            this.textDataKey = config.textDataKey;
        }
        if (config.clickDataKey !== undefined) {
            this.clickDataKey = config.clickDataKey;
        }
        if (config.clickValue !== undefined) {
            this.clickValue = config.clickValue;
        }
        if (config.enabledText !== undefined) {
            this.enabledText = config.enabledText;
        }
        if (config.disabledText !== undefined) {
            this.disabledText = config.disabledText;
        }

        // 重新初始化数据绑定
        this.initDataBindings();
    }
}