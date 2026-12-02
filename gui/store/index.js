import {useStore as baseUseStore, createStore} from 'vuex'

export default createStore({
    state: {
        openTab: [],//所有打开的路由
        activeIndex: '/empty', //也可以是默认激活路径；激活状态
        tableData: {},
        connectList: [],
        lastConnect: null,
        lastDatabase: {},
        theme: 'light' // 主题：light 白色 / dark 黑色
    },
    mutations: {
        getTabs(state){
            return state.openTab;
        },
        // 添加tabs
        add_tabs(state, data) {
            console.log(data)
            let flag = 0
            state.openTab.forEach(e => {
                if (e['route'] === data.route) {
                    flag = 1
                }
            })
            if (flag === 0) {
                state.openTab.push(data);
            }
        },
        // 删除tabs
        delete_tabs(state, route) {
            let index = 0;
            let lastUrl = ""
            let nowActiveUrl = ""
            for (let option of state.openTab) {
                if (option.route === route) {
                    if (state.activeIndex === option.route) {
                        lastUrl = nowActiveUrl
                    }
                    break;
                }
                nowActiveUrl = option.route
                index++;
            }
            this.state.openTab.splice(index, 1);
            if (lastUrl) {
                state.activeIndex = lastUrl;
            }

        },
        // 切换主题
        set_theme(state, theme) {
            state.theme = theme;
            applyTheme(theme);
        },
        // 设置当前激活的tab
        set_active_index(state, index) {
            if (state.openTab.length > 10) {
                return
            }
            state.activeIndex = index;
        },
    },

    actions: {},
    modules: {}

})

// 将主题应用到页面根元素，并记录到本地
export function applyTheme(theme) {
    const dark = theme === 'dark';
    const rootEl = document.documentElement;
    rootEl.classList.toggle('dark', dark);
    rootEl.style.colorScheme = dark ? 'dark' : 'light';
    document.body.style.backgroundColor = dark ? '#141414' : '#ffffff';
    localStorage.setItem('theme', theme);
}

// 读取上次选择的主题，默认白色
export function getSavedTheme() {
    return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
}

export function useStore() {
    return baseUseStore()
}