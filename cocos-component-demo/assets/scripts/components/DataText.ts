import { _decorator, Label } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 数据驱动文本组件
 * 根据数据变化自动更新文本内容
 */
@ccclass('DataText')
export class DataText extends BaseComponent {
    @property(Label)
    label: Label = null!;

    @property
    dataKey: string = '';

    @property
    format: string = '{value}'; // 格式化字符串，支持 {value} 占位符

    onLoad() {
        super.onLoad();
        if (!this.label) {
            this.label = this.getComponent(Label);
        }
    }

    protected initDataBindings(): void {
        if (this.dataKey) {
            this.bindData(this.dataKey, this.updateText);
        }
    }

    /**
     * 更新文本内容
     * @param newValue 新值
     * @param oldValue 旧值
     */
    private updateText(newValue: any, oldValue: any): void {
        if (this.label) {
            let text = this.format;
            if (typeof newValue === 'object') {
                // 如果是对象，替换所有属性
                Object.keys(newValue).forEach(key => {
                    text = text.replace(new RegExp(`{${key}}`, 'g'), newValue[key]);
                });
            } else {
                // 如果是简单值，替换 {value} 占位符
                text = text.replace(/{value}/g, String(newValue));
            }
            this.label.string = text;
        }
    }

    /**
     * 设置数据键
     * @param key 数据键
     */
    public setDataKey(key: string): void {
        if (this.dataKey) {
            // 取消旧的绑定
            const oldCallback = this._dataBindings.get(this.dataKey);
            if (oldCallback) {
                this.dataManager.unsubscribe(this.dataKey, oldCallback);
                this._dataBindings.delete(this.dataKey);
            }
        }

        this.dataKey = key;
        if (key) {
            this.bindData(key, this.updateText);
        }
    }
}