/* --- ハンバーガーメニューの動作 --- */
const hamburger = document.querySelector('.hamburger-menu');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('is-active');
        navMenu.classList.toggle('is-active');
    });
}


/* --- Profileページの回路エフェクト --- */
const circuitContainer = document.querySelector('.circuit-trace');

if (circuitContainer) {
    const numberOfSegments = 30; // 光の線のセグメント数
    const segments = []; // 生成した光の線を保存する配列

    // --- 光の線を生成 ---
    for (let i = 0; i < numberOfSegments; i++) {
        const segment = document.createElement('div');
        segment.classList.add('trace-segment');
        circuitContainer.appendChild(segment);
        segments.push(segment);
    }

    // アニメーションを実行する関数
    const runAnimation = () => {
        // アニメーションの軌道となる四角形のサイズを取得
        const traceWidth = circuitContainer.offsetWidth;
        const traceHeight = circuitContainer.offsetHeight;

        // アニメーションの各フェーズの時間を定義
        const lapDuration = 500; // 1周の速さ (ミリ秒)
        const totalLapTime = lapDuration * 2; // 2周分の合計時間
        const disperseDuration = 1500; // 散開にかかる時間
        const totalDuration = totalLapTime + disperseDuration; // アニメーション全体の時間

        segments.forEach((segment, i) => {
            // 各線がスタートするまでの遅延時間
            const delay = i * 20;

            // ランダムな散開先の座標を計算
            const angle = Math.random() * 2 * Math.PI;
            const radius = window.innerHeight * 0.8 + Math.random() * 200;
            const finalX = Math.cos(angle) * radius;
            const finalY = Math.sin(angle) * radius;

            // 全ての動きを transform で制御する
            const keyframes = [
                // --- 待機 ---
                { transform: `translate(0px, ${traceHeight}px) rotate(0deg)`, opacity: 0, offset: 0 },
                // --- 1周目 ---
                { transform: `translate(0px, ${traceHeight}px) rotate(0deg)`, opacity: 1, offset: 0.01 },
                { transform: `translate(0px, 0px) rotate(90deg)`, offset: 0.125 },
                { transform: `translate(${traceWidth}px, 0px) rotate(180deg)`, offset: 0.25 },
                { transform: `translate(${traceWidth}px, ${traceHeight}px) rotate(270deg)`, offset: 0.375 },
                { transform: `translate(0px, ${traceHeight}px) rotate(360deg)`, offset: 0.5 },
                // --- 2周目 ---
                { transform: `translate(0px, 0px) rotate(450deg)`, offset: 0.625 },
                { transform: `translate(${traceWidth}px, 0px) rotate(540deg)`, offset: 0.75 },
                { transform: `translate(${traceWidth}px, ${traceHeight}px) rotate(630deg)`, offset: 0.875 },
                { transform: `translate(0px, ${traceHeight}px) rotate(720deg)`, opacity: 1, offset: 1.0 }
            ];

            // アニメーションのタイミングを調整
            const timing = {
                duration: totalLapTime, // 2周する時間
                iterations: 1,
                easing: 'linear',
                delay: delay,
                fill: 'forwards'
            };
            
            // 周回アニメーションを実行
            const lapAnimation = segment.animate(keyframes, timing);
            
            // 周回アニメーションが終わったら、散開アニメーションを実行
            lapAnimation.onfinish = () => {
                const disperseKeyframes = [
                    {
                        transform: `translate(0px, ${traceHeight}px) rotate(720deg)`,
                        opacity: 1
                    },
                    {
                        transform: `translate(${finalX}px, ${finalY}px) rotate(${1080 + Math.random() * 360}deg)`,
                        opacity: 0
                    }
                ];

                segment.animate(disperseKeyframes, {
                    duration: disperseDuration,
                    easing: 'ease-out',
                    fill: 'forwards'
                });
            };
        });
    };

    runAnimation();
}