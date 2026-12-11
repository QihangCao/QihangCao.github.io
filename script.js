const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const tabList = document.querySelector(".publication-tabs");

if (tabList) {
  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

  function showTab(selectedTab) {
    tabs.forEach((tab, index) => {
      const selected = tab === selectedTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[index].hidden = !selected;
    });
  }

  function tabFromHash() {
    return tabs.find((tab) => tab.getAttribute("aria-controls") === location.hash.slice(1));
  }

  tabs.forEach((tab, index) => {
    const panel = panels[index];
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    panel.tabIndex = 0;

    tab.addEventListener("click", () => {
      showTab(tab);
      history.replaceState(history.state, "", "#" + panel.id);
    });
  });

  tabList.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    const index = tabs.indexOf(event.target);
    let nextIndex;
    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index + tabs.length - 1) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    tabs[nextIndex].focus({ preventScroll: true });
    tabs[nextIndex].click();
  });

  showTab(tabFromHash() || tabs[0]);
  tabList.hidden = false;
  window.addEventListener("hashchange", () => {
    const requested = tabFromHash();
    if (requested) showTab(requested);
  });
}
