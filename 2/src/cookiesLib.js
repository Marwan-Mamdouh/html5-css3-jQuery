function getCookie(cookieName) {
  const cookies = document.cookie.split("; ");
  const cookie = cookies.find(function (row) {
    return row.startsWith(cookieName + "=");
  });
  return cookie ? cookie.split("=")[1] : undefined;
}

function setCookie(cookieName, cookieValue, expiryDate) {
  let cookie;
  if (cookieName && cookieValue) {
    cookie = cookieName + "=" + cookieValue;
    if (expiryDate) {
      cookie += ";expires= " + expiryDate;
    }
    cookie += ";path/";
    document.cookie = cookie;
  }
}

function deleteCookie(cookieName) {
  let today = new Date();
  document.cookie =
    cookieName + "=;expires=" + today.setMonth(today.getMonth - 1);
}

function allCookieList() {
  let associativeCookie = [];
  const cookieList = document.cookie.split("; ");
  for (const cookie of cookieList) {
    let [key, value] = cookie.split("=");
    associativeCookie[key] = value;
  }
  return associativeCookie;
}

function hasCookie(cookieName) {
  return allCookieList()[cookieName];
}

(function () {
  let testStr = "hello";
  try {
    localStorage.setItem(testStr, testStr);
    localStorage.removeItem(testStr);
    // return;
  } catch (error) {
    throw error;
  }

  window.localStorage = {
    setItem(key, value, expires) {
      setCookie(key, value, expires);
    },
    getItem(key) {
      return getCookie(key);
    },
    removeItem(cookieName) {
      deleteCookie(cookieName);
    },
  };
})();
