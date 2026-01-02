"use client";

import React, { useRef, useEffect } from 'react';
import { useUIStore } from '@/store'; // Alias might need checking if tsconfig paths are set
import styles from './ResizablePanes.module.css'; // We need to create this

interface Props {
    left: React.ReactNode;
    center: React.ReactNode;
    right: React.ReactNode;
}

export const ResizablePanes: React.FC<Props> = ({ left, center, right }) => {
    const { leftPaneWidth, rightPaneWidth, setLeftPaneWidth, setRightPaneWidth } = useUIStore();
    const containerRef = useRef<HTMLDivElement>(null);

    const startResize = (direction: 'left' | 'right') => (e: React.MouseEvent) => {
        e.preventDefault();
        const startX = e.clientX;
        const startWidth = direction === 'left' ? leftPaneWidth : rightPaneWidth;

        const onMouseMove = (moveEvent: MouseEvent) => {
            if (!containerRef.current) return;
            const totalWidth = containerRef.current.offsetWidth;
            const deltaPixels = direction === 'left'
                ? moveEvent.clientX - startX
                : startX - moveEvent.clientX;

            const deltaPercent = (deltaPixels / totalWidth) * 100;
            const newWidth = Math.max(10, Math.min(40, startWidth + deltaPercent)); // Clamp between 10% and 40%

            if (direction === 'left') setLeftPaneWidth(newWidth);
            else setRightPaneWidth(newWidth);
        };

        const onMouseUp = () => {
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
            document.body.style.cursor = 'default';
        };

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
        document.body.style.cursor = 'col-resize';
    };

    return (
        <div className={styles.container} ref={containerRef}>
            <aside className={styles.pane} style={{ width: `${leftPaneWidth}%` }}>
                {left}
            </aside>

            <div className={styles.resizer} onMouseDown={startResize('left')} />

            <main className={styles.centerPane}>
                {center}
            </main>

            <div className={styles.resizer} onMouseDown={startResize('right')} />

            <aside className={styles.pane} style={{ width: `${rightPaneWidth}%` }}>
                {right}
            </aside>
        </div>
    );
};
