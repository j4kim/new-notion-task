document.addEventListener("alpine:init", () => {
  Alpine.data("form", () => ({
    secret: localStorage.secret,
    task_name: "",
    task_body: "",

    requiresSecret: !localStorage.secret,

    sending: false,

    error: null,
    task: null,

    dataSources: [],
    ds_index: 0,

    async init() {
      response = await fetch("/api/data-sources");
      this.dataSources = await response.json();
    },

    async submit() {
      this.task = this.error = null;
      this.sending = true;

      let response;

      try {
        response = await fetch("/api/task", {
          method: "post",
          headers: {
            "content-type": "application/json",
            "x-secret": this.secret,
          },
          body: JSON.stringify({
            task_name: this.task_name,
            task_body: this.task_body,
            ds_index: this.ds_index,
          }),
        });
      } catch (e) {
        this.error = e.message;
        console.error(e);
        return;
      } finally {
        this.sending = false;
      }

      let json;

      try {
        json = await response.json();
      } catch (e) {
        this.error = "Réponse non json";
        console.error(e);
        return;
      }

      if (!response.ok) {
        this.error = json.error || response.status;
        if (response.status === 401) {
          localStorage.removeItem("secret");
          this.requiresSecret = true;
        }
        return;
      }

      this.requiresSecret = false;
      localStorage.secret = this.secret;

      this.task_name = "";
      this.task_body = "";

      this.task = json.task;

      this.$el.querySelector('input[name="task_name"]').focus();
    },
  }));
});
