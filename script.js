function Time(h, m, s) {
  if (h >= 24 || m >= 60 || s >= 60) {
    console.log("You entered an incorrect time")
    return false
  }
  this.hours = h;
  this.minutes = m;
  this.seconds = s;
}

Time.prototype.showTime = function () {
  console.log(`${this.hours} : ${this.minutes} : ${this.seconds}`)
}

Time.prototype.addHours = function (h) {
  this.hours += h;
  if (this.hours >= 24) {
    this.hours %= 24;
  }
}

Time.prototype.addMinutes = function (m) {
  this.minutes += m;
  if (this.minutes >= 60) {
    const h = Math.floor(this.minutes / 60);
    this.addHours(h);
    this.minutes %= 60; 
  }
}

  Time.prototype.addSeconds = function (s) {
    this.seconds += s;
    if (this.seconds >= 60) {
      const m = Math.floor(this.seconds / 60);
      this.addMinutes(m);
      this.seconds %= 60;
    }
  }

const incorrectTime = new Time(24, 60, 60);
console.log("incorrectTime", incorrectTime);

const time = new Time(10, 25, 25);
console.log("time", time);

time.addHours(75);
time.showTime();
time.addMinutes(75);
time.showTime();
time.addSeconds(75);
time.showTime();