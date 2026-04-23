import { ReactNode, memo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import s from './Modal.module.css';

type ModalProps = {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
	className?: string;
	closeButtonAriaLabel?: string;
};

const ModalComponent = ({
	isOpen,
	onClose,
	children,
	className,
	closeButtonAriaLabel = 'Закрыть модальное окно',
}: ModalProps) => {
	const closeButtonRef = useRef<HTMLButtonElement>(null);
	const modalRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLElement | null>(null);
	const wasOpenRef = useRef(false);

	useEffect(() => {
		if (!isOpen) {
			if (wasOpenRef.current && triggerRef.current?.isConnected) {
				triggerRef.current.focus();
				wasOpenRef.current = false;
			}
			return;
		}

		triggerRef.current =
			document.activeElement instanceof HTMLElement
				? document.activeElement
				: null;
		wasOpenRef.current = true;

		const focusId = requestAnimationFrame(() => {
			closeButtonRef.current?.focus();
		});

		return () => {
			cancelAnimationFrame(focusId);
		};
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleEscClose = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				onClose();
			}
		};

		document.addEventListener('keydown', handleEscClose);

		return () => {
			document.removeEventListener('keydown', handleEscClose);
		};
	}, [isOpen, onClose]);

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleOutsideMouseDown = (event: globalThis.MouseEvent) => {
			const target = event.target;
			if (!(target instanceof Node)) {
				return;
			}

			if (modalRef.current && !modalRef.current.contains(target)) {
				onClose();
			}
		};

		document.addEventListener('mousedown', handleOutsideMouseDown);

		return () => {
			document.removeEventListener('mousedown', handleOutsideMouseDown);
		};
	}, [isOpen, onClose]);

	const modalRoot =
		typeof document !== 'undefined'
			? document.getElementById('modal-root')
			: null;

	if (!isOpen || !modalRoot) {
		return null;
	}

	return createPortal(
		<div className={s.overlay}>
			<div
				ref={modalRef}
				className={classNames(s.modal, className)}
				role='dialog'
				aria-modal='true'>
				<button
					ref={closeButtonRef}
					type='button'
					className={s.close}
					onClick={onClose}
					aria-label={closeButtonAriaLabel}>
					x
				</button>
				<div className={s.content}>{children}</div>
			</div>
		</div>,
		modalRoot
	);
};

export const Modal = memo(ModalComponent);
