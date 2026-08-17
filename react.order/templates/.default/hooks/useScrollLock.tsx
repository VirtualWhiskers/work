export default function useScrollLock() {
    function disableScroll() {
        const x = window.scrollX;
        const y = window.scrollY;
        window.onscroll = function () {
            window.scrollTo(x, y);
        };
    }

    function enableScroll() {
        window.onscroll = function () {};
    }

    return { disableScroll, enableScroll };
}
