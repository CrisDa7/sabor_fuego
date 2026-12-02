type Validator<T> = (value: unknown) => value is T

export const storage = {
  get<T>(
    key: string,
    defaultValue: T,
    validator?: Validator<T>,
  ): T {
    try {
      const item = localStorage.getItem(key)

      if (item === null) {
        return defaultValue
      }

      const value: unknown = JSON.parse(item)

      if (validator && !validator(value)) {
        return defaultValue
      }

      return value as T
    } catch {
      return defaultValue
    }
  },

  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      console.warn(`No se pudo guardar: ${key}`)
    }
  },

  remove(key: string): void {
    try {
      localStorage.removeItem(key)
    } catch {
      console.warn(`No se pudo eliminar: ${key}`)
    }
  },
}
