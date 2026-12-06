
import { useState } from 'react';
import type { FormEvent } from 'react';

import {
    FormWrapper,
    FormBlock,
    FormLabel,
    FormField,
    FormControl
} from './Form.styled';

import plusIcon from '../../assets/images/plus.png';

type FormProps = {
    createNewToDo: (text: string) => void;
};

export const Form = ({ createNewToDo }: FormProps) => {
    const [text, setText] = useState<string>('');

    const formSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedText = text.trim();

        if (!trimmedText) {
            return;
        }

        createNewToDo(trimmedText);
        setText('');
    };

    return (
        <FormWrapper>
            <FormBlock action="#" onSubmit={formSubmit}>
                <FormLabel>
                    <FormField
                        value={text}
                        type="text"
                        onChange={(event) => setText(event.target.value)}
                    />
                    <FormControl
                        type="submit"
                        aria-label="Добавить задачу"
                        icon={plusIcon}
                    />
                </FormLabel>
            </FormBlock>
        </FormWrapper>
    );
};
