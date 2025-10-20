import cls from './AppInput.module.css'

interface Props {
    placeholder: string
    type: string
    value: string | number
    onChange: (value: string) => void
}

export const AppInput = (props: Props) => {
    const { placeholder, type, onChange, value } = props

    return (
        <input
            className={cls.input}
            placeholder={placeholder}
            type={type}
            value={value}
            onChange={(event) => onChange(event.target.value)}
        />
    )
}
