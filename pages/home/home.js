Page({
  data: {
    recentWorks: []
  },

  onShow() {
    const works = wx.getStorageSync("works") || [];
    this.setData({
      recentWorks: works.slice(0, 3)
    });
  }
});
