/**
 * Study Timer — 学习计时器
 *
 * 功能：
 * - 开始 / 暂停 / 重置计时
 * - 计时显示（HH:MM:SS）
 * - 今日学习次数统计
 * - 按钮状态管理
 */

(function () {
    "use strict";

    // DOM 元素
    var timerEl = document.getElementById("timer");
    var btnStart = document.getElementById("btnStart");
    var btnPause = document.getElementById("btnPause");
    var btnReset = document.getElementById("btnReset");
    var sessionCountEl = document.getElementById("sessionCount");

    // 状态
    var seconds = 0;
    var timerId = null;
    var sessionCount = 0;

    /**
     * 将秒数格式化为 HH:MM:SS
     */
    function formatTime(totalSeconds) {
        var h = Math.floor(totalSeconds / 3600);
        var m = Math.floor((totalSeconds % 3600) / 60);
        var s = totalSeconds % 60;
        return pad(h) + ":" + pad(m) + ":" + pad(s);
    }

    /**
     * 补零到两位
     */
    function pad(num) {
        return num < 10 ? "0" + num : "" + num;
    }

    /**
     * 更新页面上的计时显示
     */
    function updateDisplay() {
        timerEl.textContent = formatTime(seconds);
    }

    /**
     * 开始计时（每秒 +1）
     */
    function startTimer() {
        // 防止重复启动
        if (timerId !== null) {
            return;
        }
        timerId = setInterval(function () {
            seconds += 1;
            updateDisplay();
        }, 1000);

        // 禁用开始按钮，防止重复点击
        btnStart.disabled = true;
    }

    /**
     * 暂停计时
     */
    function pauseTimer() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }

        // 恢复开始按钮
        btnStart.disabled = false;
    }

    /**
     * 重置计时
     */
    function resetTimer() {
        // 先暂停
        pauseTimer();

        // 如果计过时，记为一次有效学习
        if (seconds > 0) {
            sessionCount += 1;
            sessionCountEl.textContent = sessionCount;
        }

        // 清零
        seconds = 0;
        updateDisplay();

        // 开始按钮已在 pauseTimer 中恢复，无需重复操作
    }

    // 绑定按钮事件
    btnStart.addEventListener("click", startTimer);
    btnPause.addEventListener("click", pauseTimer);
    btnReset.addEventListener("click", resetTimer);

})();
