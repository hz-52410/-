import { _decorator, Node, Prefab, instantiate } from 'cc';
import { BaseComponent } from '../core/BaseComponent';

const { ccclass, property } = _decorator;

/**
 * 数据驱动列表组件
 * 根据数据变化自动更新列表内容
 */
@ccclass('DataList')
export class DataList extends BaseComponent {
    @property(Node)
    content: Node = null!; // 列表容器节点

    @property(Prefab)
    itemPrefab: Prefab = null!; // 列表项预制体

    @property
    dataKey: string = ''; // 数据键

    @property
    itemComponentName: string = ''; // 列表项组件名称

    private _items: Node[] = []; // 当前列表项节点

    onLoad() {
        super.onLoad();
        if (!this.content) {
            this.content = this.node;
        }
    }

    protected initDataBindings(): void {
        if (this.dataKey) {
            this.bindData(this.dataKey, this.updateList);
        }
    }

    /**
     * 更新列表
     * @param newValue 新值（数组）
     * @param oldValue 旧值
     */
    private updateList(newValue: any[], oldValue: any[]): void {
        if (!Array.isArray(newValue)) {
            console.warn('DataList: 数据必须是数组类型');
            return;
        }

        // 清除现有项目
        this.clearItems();

        // 创建新项目
        newValue.forEach((itemData, index) => {
            this.createItem(itemData, index);
        });
    }

    /**
     * 创建列表项
     * @param itemData 项目数据
     * @param index 索引
     */
    private createItem(itemData: any, index: number): void {
        if (!this.itemPrefab) {
            console.warn('DataList: 未设置 itemPrefab');
            return;
        }

        const itemNode = instantiate(this.itemPrefab);
        this.content.addChild(itemNode);
        this._items.push(itemNode);

        // 设置项目数据
        if (this.itemComponentName) {
            const itemComponent = itemNode.getComponent(this.itemComponentName);
            if (itemComponent && typeof itemComponent.setData === 'function') {
                itemComponent.setData(itemData, index);
            }
        }

        // 触发项目创建事件
        this.onItemCreated(itemNode, itemData, index);
    }

    /**
     * 清除所有列表项
     */
    private clearItems(): void {
        this._items.forEach(item => {
            if (item && item.isValid) {
                item.destroy();
            }
        });
        this._items = [];
    }

    /**
     * 项目创建完成回调
     * @param itemNode 项目节点
     * @param itemData 项目数据
     * @param index 索引
     */
    protected onItemCreated(itemNode: Node, itemData: any, index: number): void {
        // 子类可以重写此方法来自定义项目创建逻辑
    }

    /**
     * 设置列表配置
     * @param config 配置对象
     */
    public setListConfig(config: {
        dataKey?: string;
        itemPrefab?: Prefab;
        itemComponentName?: string;
    }): void {
        if (config.dataKey !== undefined) {
            this.dataKey = config.dataKey;
        }
        if (config.itemPrefab !== undefined) {
            this.itemPrefab = config.itemPrefab;
        }
        if (config.itemComponentName !== undefined) {
            this.itemComponentName = config.itemComponentName;
        }

        // 重新初始化数据绑定
        this.initDataBindings();
    }

    /**
     * 获取当前列表项数量
     */
    public getItemCount(): number {
        return this._items.length;
    }

    /**
     * 获取指定索引的列表项
     * @param index 索引
     */
    public getItem(index: number): Node | null {
        return this._items[index] || null;
    }
}