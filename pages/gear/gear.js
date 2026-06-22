const app = getApp();

Page({
  data: {
    gearGroups: []
  },

  onLoad() {
    this.setData({
      gearGroups: app.globalData.gearGroups
    });
  }
});
