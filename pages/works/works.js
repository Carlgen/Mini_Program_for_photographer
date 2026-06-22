const app = getApp();

function formatTime(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");
  return `${year}-${month}-${day} ${hour}:${minute}`;
}

Page({
  data: {
    subjects: [],
    subjectIndex: 0,
    photo: "",
    description: "",
    works: []
  },

  onLoad() {
    this.setData({
      subjects: app.globalData.subjects
    });
  },

  onShow() {
    this.loadWorks();
  },

  loadWorks() {
    this.setData({
      works: wx.getStorageSync("works") || []
    });
  },

  onSubjectChange(event) {
    this.setData({
      subjectIndex: Number(event.detail.value)
    });
  },

  choosePhoto() {
    wx.chooseMedia({
      count: 1,
      mediaType: ["image"],
      sourceType: ["album", "camera"],
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0];
        if (file) {
          wx.saveFile({
            tempFilePath: file.tempFilePath,
            success: (saveRes) => {
              this.setData({
                photo: saveRes.savedFilePath
              });
            },
            fail: () => {
              this.setData({
                photo: file.tempFilePath
              });
            }
          });
        }
      }
    });
  },

  onDescriptionInput(event) {
    this.setData({
      description: event.detail.value
    });
  },

  publishWork() {
    const description = this.data.description.trim();
    if (!this.data.photo) {
      wx.showToast({
        title: "请添加照片",
        icon: "none"
      });
      return;
    }

    if (!description) {
      wx.showToast({
        title: "请填写描述",
        icon: "none"
      });
      return;
    }

    const works = wx.getStorageSync("works") || [];
    const newWork = {
      id: Date.now().toString(),
      subject: this.data.subjects[this.data.subjectIndex],
      photo: this.data.photo,
      description,
      createdAt: formatTime(new Date())
    };

    const nextWorks = [newWork].concat(works);
    wx.setStorageSync("works", nextWorks);
    this.setData({
      works: nextWorks,
      photo: "",
      description: "",
      subjectIndex: 0
    });
    wx.showToast({
      title: "已发布",
      icon: "success"
    });
  },

  deleteWork(event) {
    const id = event.currentTarget.dataset.id;
    const nextWorks = this.data.works.filter((item) => item.id !== id);
    wx.setStorageSync("works", nextWorks);
    this.setData({
      works: nextWorks
    });
  }
});
