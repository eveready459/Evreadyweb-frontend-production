'use client'

import { Listbox } from '@headlessui/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

type Option = {
    name: string
    value: string
}

interface CustomSelectProps {
    options: Option[]
    name: string
    value: string
    onChange: (field: string, value: any, shouldValidate?: boolean) => void
    error?: string
    placeholder?: string
}

export default function CustomSelect({
    options,
    name,
    value,
    onChange,
    error,
    placeholder = 'Select an option',
}: CustomSelectProps) {
    const [selected, setSelected] = useState<Option>(options[0])

    useEffect(() => {
        const found = options.find((opt) => opt.value === value)
        if (found) setSelected(found)
    }, [value, options])

    const handleChange = (option: Option) => {
        setSelected(option)
        onChange(name, option.value)
    }

    const handleOpen = () => {
        // reset body styles added by headless ui
        document.body.style.overflow = 'unset'
        document.body.style.paddingRight = '0px'
    }

    return (
        <div className="relative w-full h-full">
            <Listbox value={selected} onChange={handleChange}>
                <div className='relative h-full'>
                    <Listbox.Button 
                        className=" truncate w-[180px] text-sm text-gray-800 appearance-none bg-white text-[#484848] border border-[#B5B5B5] focus:outline-none pl-4 py-4 pr-[60px] w-full text-left max-md:text-sm cursor-pointer h-full"
                        onFocus={handleOpen}
                    >
                        {selected?.name || placeholder}
                    </Listbox.Button>

                    {/* Chevron */}
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-[50px] max-lg:h-[54px] bg-[#EE1C25] flex items-center justify-center pointer-events-none max-md:h-[51.6px] z-10 h-full">
                        <Image src="/images/chevron.svg" alt="chevron" width={16} height={16} priority />
                    </div>

                    <Listbox.Options className="select_dropdown_custom absolute z-50 w-full mt-1 bg-white border border-[#B5B5B5] max-h-60 overflow-auto shadow-lg">
                        {options.map((option, idx) => (
                            <Listbox.Option key={idx} value={option}>
                                {({ active }) => (
                                    <div
                                        className={`cursor-pointer px-4 py-2 text-sm ${active ? 'bg-[#ee1c25] text-white' : 'text-[#484848]'}`}
                                    >
                                        {option.name}
                                    </div>
                                )}
                            </Listbox.Option>
                        ))}
                    </Listbox.Options>
                </div>
            </Listbox>
            {error && <p className="text-[#EE1C25] text-[12px] max-md:text-[11px] absolute bottom-[-20px] left-0">{error}</p>}
        </div>
    )
}