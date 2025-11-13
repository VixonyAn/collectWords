const app = Vue.createApp({

    data() {
        return {
            word: "Start",
            words: [],
            message: "",
            show: false,
        }
    },

    methods: {
        Save(){
            this.words.push(this.word);
            this.word = ' '
        },
        Show(){
            this.message = this.words.toString();
            this.show = !this.show;
        },
        Clear(){
            this.words = [];
            this.message = ' '
        },
    },

    computed: {
        myComputed() {
            return ''
        },   
    }

}).mount("#app")