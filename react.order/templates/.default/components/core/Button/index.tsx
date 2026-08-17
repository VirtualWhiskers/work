import clsx from 'clsx';
import React, {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    ReactNode,
} from 'react';

import './style.sass';

type ButtonProps = {
    children: ReactNode;
    className?: string;
    disabled?: boolean;
    variant?: 'primary';
};

type TActionProps = ButtonProps &
    (
        | (ButtonHTMLAttributes<HTMLButtonElement> & {
              as: 'button';
          })
        | (Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonProps> & {
              as: 'a';
          })
        | (Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonProps> & {
              as: 'externalLink';
          })
    );

function Button({
    className,
    children,
    variant = 'primary',
    ...props
}: TActionProps) {
    const classNames = clsx(
        variant === 'primary' && 'button-primary',
        className,
        'href' in props && props.disabled && 'disabled'
    );
    const { as, ...rest } = props;
    const type = rest?.type ? rest.type : 'button';

    if (props.as === 'externalLink') {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars,unused-imports/no-unused-vars
        const { as, ...rest } = props;
        return (
            <a className={classNames} {...rest}>
                {children}
            </a>
        );
    }

    if (props.as === 'a') {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars,unused-imports/no-unused-vars
        const { as, ...rest } = props;
        return rest.href ? (
            <a className={classNames} href={rest.href} {...rest}>
                {children}
            </a>
        ) : null;
    }

    return (
        <button
            // @ts-ignore
            type={type}
            disabled={props.disabled}
            className={classNames}
            {...rest}
        >
            {children}
        </button>
    );
}

export default Button;
