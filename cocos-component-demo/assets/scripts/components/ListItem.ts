import { _decorator, Node, Label, Sprite } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 列表项组件
 * 用于显示列表中的单个项目
 */
@ccclass('ListItem')
export class ListItem extends BaseComponent {
    @property(Label)
    titleLabel: Label = null!;

    @property(Label)
    descLabel: Label = null!;

    @property(Sprite)
    iconSprite: Sprite = null!;

    @property(Node)
    selectIndicator: Node = null!; // 选中状态指示器

    private _itemData: any = null;
    private _itemIndex: number = -1;

    onLoad() {
        super.onLoad();
        if (!this.titleLabel) {
            this.titleLabel = this.getComponentInChildren(Label);
        }
    }

    /**
     * 设置项目数据
     * @param data 项目数据
     * @param index 索引
     */
    public setData(data: any, index: number): void {
        this._itemData = data;
        this._itemIndex = index;
        this.updateDisplay();
    }

    /**
     * 更新显示内容
     */
    private updateDisplay(): void {
        if (!this._itemData) return;

        // 更新标题
        if (this.titleLabel && this._itemData.title !== undefined) {
            this.titleLabel.string = this._itemData.title;
        }

        // 更新描述
        if (this.descLabel && this._itemData.description !== undefined) {
            this.descLabel.string = this._itemData.description;
        }

        // 更新图标
        if (this.iconSprite && this._itemData.icon) {
            // 这里可以加载图标资源
            // this.iconSprite.spriteFrame = this._itemData.icon;
        }

        // 更新选中状态
        this.updateSelectState();
    }

    /**
     * 更新选中状态
     */
    private updateSelectState(): void {
        if (this.selectIndicator) {
            const isSelected = this._itemData && this._itemData.selected === true;
            this.selectIndicator.active = isSelected;
        }
    }

    /**
     * 获取项目数据
     */
    public getItemData(): any {
        return this._itemData;
    }

    /**
     * 获取项目索引
     */
    public getItemIndex(): number {
        return this._itemIndex;
    }

    /**
     * 设置选中状态
     * @param selected 是否选中
     */
    public setSelected(selected: boolean): void {
        if (this._itemData) {
            this._itemData.selected = selected;
            this.updateSelectState();
        }
    }

    /**
     * 点击事件处理
     */
    public onItemClick(): void {
        if (this._itemData) {
            // 切换选中状态
            this.setSelected(!this._itemData.selected);
            
            // 触发点击事件
            this.node.emit('item-click', this._itemData, this._itemIndex);
        }
    }
}