import cls from './AppSelect.module.css'

interface Props<T extends string> {
    options: string[]
    defaultValue: string
    value: string
    onChange: (value: T) => void
}

export const AppSelect = <T extends string>(props: Props<T>) => {
    const { options, defaultValue, value, onChange } = props

    return (
        <select
            value={value}
            onChange={(event) => onChange(event.target.value as T)}
            className={cls.select}
            defaultValue={defaultValue}
        >
            {options.map((option) => {
                return (
                    <option key={option} value={option}>
                        {option}
                    </option>
                )
            })}
        </select>
    )
}
