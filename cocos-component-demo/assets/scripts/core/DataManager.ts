/**
 * 数据管理器 - 实现数据绑定和观察者模式
 * 支持数据变化时自动通知所有订阅者
 */
export class DataManager {
    private static _instance: DataManager;
    private _data: Map<string, any> = new Map();
    private _observers: Map<string, Set<Function>> = new Map();

    public static getInstance(): DataManager {
        if (!this._instance) {
            this._instance = new DataManager();
        }
        return this._instance;
    }

    /**
     * 设置数据
     * @param key 数据键
     * @param value 数据值
     */
    public setData(key: string, value: any): void {
        const oldValue = this._data.get(key);
        this._data.set(key, value);
        
        // 如果值发生变化，通知所有观察者
        if (oldValue !== value) {
            this.notifyObservers(key, value, oldValue);
        }
    }

    /**
     * 获取数据
     * @param key 数据键
     * @returns 数据值
     */
    public getData(key: string): any {
        return this._data.get(key);
    }

    /**
     * 订阅数据变化
     * @param key 数据键
     * @param callback 回调函数
     */
    public subscribe(key: string, callback: Function): void {
        if (!this._observers.has(key)) {
            this._observers.set(key, new Set());
        }
        this._observers.get(key)!.add(callback);
    }

    /**
     * 取消订阅
     * @param key 数据键
     * @param callback 回调函数
     */
    public unsubscribe(key: string, callback: Function): void {
        const observers = this._observers.get(key);
        if (observers) {
            observers.delete(callback);
        }
    }

    /**
     * 通知观察者
     * @param key 数据键
     * @param newValue 新值
     * @param oldValue 旧值
     */
    private notifyObservers(key: string, newValue: any, oldValue: any): void {
        const observers = this._observers.get(key);
        if (observers) {
            observers.forEach(callback => {
                try {
                    callback(newValue, oldValue);
                } catch (error) {
                    console.error(`DataManager: Error in observer callback for key "${key}":`, error);
                }
            });
        }
    }

    /**
     * 批量设置数据
     * @param data 数据对象
     */
    public setBatchData(data: Record<string, any>): void {
        Object.keys(data).forEach(key => {
            this.setData(key, data[key]);
        });
    }

    /**
     * 清除所有数据
     */
    public clear(): void {
        this._data.clear();
        this._observers.clear();
    }
}