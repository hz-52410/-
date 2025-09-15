import { _decorator, Component, Node } from 'cc';
import { DataManager } from './DataManager';

const { ccclass, property } = _decorator;

/**
 * 基础组件类 - 提供数据绑定功能
 * 所有需要数据驱动的组件都应该继承此类
 */
@ccclass('BaseComponent')
export class BaseComponent extends Component {
    protected dataManager: DataManager;
    private _dataBindings: Map<string, Function> = new Map();

    onLoad() {
        this.dataManager = DataManager.getInstance();
        this.initDataBindings();
    }

    onDestroy() {
        // 清理所有数据绑定
        this._dataBindings.forEach((callback, key) => {
            this.dataManager.unsubscribe(key, callback);
        });
        this._dataBindings.clear();
    }

    /**
     * 初始化数据绑定
     * 子类应该重写此方法来设置数据绑定
     */
    protected initDataBindings(): void {
        // 子类实现
    }

    /**
     * 绑定数据到UI更新方法
     * @param dataKey 数据键
     * @param updateMethod 更新方法
     */
    protected bindData(dataKey: string, updateMethod: Function): void {
        // 创建绑定回调
        const callback = (newValue: any, oldValue: any) => {
            updateMethod.call(this, newValue, oldValue);
        };

        // 订阅数据变化
        this.dataManager.subscribe(dataKey, callback);
        
        // 保存绑定关系
        this._dataBindings.set(dataKey, callback);

        // 立即执行一次更新
        const currentValue = this.dataManager.getData(dataKey);
        if (currentValue !== undefined) {
            updateMethod.call(this, currentValue, undefined);
        }
    }

    /**
     * 设置数据
     * @param key 数据键
     * @param value 数据值
     */
    protected setData(key: string, value: any): void {
        this.dataManager.setData(key, value);
    }

    /**
     * 获取数据
     * @param key 数据键
     * @returns 数据值
     */
    protected getData(key: string): any {
        return this.dataManager.getData(key);
    }

    /**
     * 批量设置数据
     * @param data 数据对象
     */
    protected setBatchData(data: Record<string, any>): void {
        this.dataManager.setBatchData(data);
    }
}