import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV({ id: 'app_storage' })

export const saveItem = (key: string, value: string): void => {
    storage.set(key, value)
}

export const getItem = (key: string): string | undefined => {
    return storage.getString(key)
}

export const removeItem = (key: string): void => {
    storage.remove(key)
}

export const clearStorage = (): void => {
    storage.clearAll()
}
