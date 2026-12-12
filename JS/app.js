// project root, so image paths work from index.html and from the HTML folder
const ROOT = new URL("..", document.currentScript.src).href;

document.addEventListener("DOMContentLoaded", () => {
  // Language button
  document.querySelectorAll(".language-btn").forEach((langBtn) => {
    langBtn.addEventListener("click", () => {
      langBtn.textContent = langBtn.textContent.trim() === "AR" ? "EN" : "AR";
    });
  });

  // Dark mode icon
  document.querySelectorAll(".mode-icon").forEach((modeBtn) => {
    modeBtn.addEventListener("click", () => {
      modeBtn.classList.toggle("bx-moon");
      modeBtn.classList.toggle("bx-sun");

      document.body.classList.toggle("dark-mode");
    });
  });

  // Mobile menu (3 lines <-> X)
  const menuBtn = document.querySelector(".menu-toggle");
  const menuIcon = document.querySelector(".menu-toggle i");
  const navPopup = document.querySelector(".popup-pages");

  if (menuBtn && menuIcon && navPopup) {
    menuBtn.addEventListener("click", () => {
      const isOpen = navPopup.classList.toggle("active");

      menuIcon.classList.toggle("bx-menu", !isOpen);
      menuIcon.classList.toggle("bx-x", isOpen);

      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Highlight the current page (compare file names, so it also works for "/HTML/")
  const getFileName = (path) => decodeURIComponent(path.split("/").pop());
  const currentPage = getFileName(window.location.pathname) || "index.html";

  document.querySelectorAll(".Desktop-menu ul li a").forEach((link) => {
    link.classList.toggle(
      "active-menu-pc",
      getFileName(link.pathname) === currentPage,
    );
  });

  document.querySelectorAll(".menu-mobile ul li a").forEach((link) => {
    link.classList.toggle(
      "active-menu-mobile",
      getFileName(link.pathname) === currentPage,
    );
  });

  // Home page slider
  const slideImages = [
    ROOT + "assets/Images/Hero Images/Hero1.webp",
    ROOT + "assets/Images/Hero Images/Hero2.webp",
    ROOT + "assets/Images/Hero Images/Hero3.webp",
    ROOT + "assets/Images/Hero Images/Hero4.webp",
    ROOT + "assets/Images/Hero Images/Hero5.webp",
    ROOT + "assets/Images/Hero Images/Hero6.webp",
  ];

  const previousImg = document.querySelector(".previous-img");
  const nextImg = document.querySelector(".next-img");
  const heroImg = document.querySelector(".hero-img");
  const dots = document.querySelectorAll(".dot");

  if (previousImg && nextImg && heroImg && dots.length > 0) {
    let currentIndex = 0;

    const showSlide = (index) => {
      currentIndex = (index + slideImages.length) % slideImages.length;

      heroImg.src = slideImages[currentIndex];

      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active-dot", dotIndex === currentIndex);
      });
    };

    previousImg.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });

    nextImg.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
      });
    });

    showSlide(0);
  }

  // Favourite buttons
  document.querySelectorAll(".dish-card__fav").forEach((favBtn) => {
    favBtn.addEventListener("click", () => {
      const heartIcon = favBtn.querySelector("i");

      if (!heartIcon) {
        return;
      }

      const isLiked = favBtn.classList.toggle("is-liked");

      heartIcon.classList.toggle("fa-regular", !isLiked);
      heartIcon.classList.toggle("fa-solid", isLiked);

      favBtn.setAttribute("aria-pressed", String(isLiked));
    });
  });
});

const main_dishes = document.querySelectorAll(".main-dishes");
const pizza_dishes = document.querySelectorAll(".pizza-dishes");
const pasta_dishes = document.querySelectorAll(".pasta");
const desserts_dishes = document.querySelectorAll(".desserts");
const drinks_dishes = document.querySelectorAll(".drinks");
const all_dishes_btn = document.querySelectorAll(".all-dishes-btn");
const main_dishes_btn = document.querySelectorAll(".main-dishes-btn");
const pizza_dishes_btn = document.querySelectorAll(".pizza-btn");
const pasta_dishes_btn = document.querySelectorAll(".pasta-btn");
const dessert_dishes_btn = document.querySelectorAll(".dessert-btn");
const drinks_dishes_btn = document.querySelectorAll(".drinks-btn");

const menu_dish_btn = document.querySelectorAll(".menu-dishes-btn");

menu_dish_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    menu_dish_btn.forEach((btn) => {
      if (btn.classList.contains("active")) {
        btn.classList.remove("active");
      }
    });
    btn.classList.add("active");
  });
});

all_dishes_btn.forEach((btn) => {
  btn.classList.add("active");
});

all_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });
  });
});

main_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

pizza_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

pasta_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

dessert_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });
  });
});

drinks_dishes_btn.forEach((btn) => {
  btn.addEventListener("click", () => {
    main_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pizza_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    pasta_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    desserts_dishes.forEach((dish) => {
      if (!dish.classList.contains("display-menu-card")) {
        dish.classList.add("display-menu-card");
      }
    });

    drinks_dishes.forEach((dish) => {
      if (dish.classList.contains("display-menu-card")) {
        dish.classList.remove("display-menu-card");
      }
    });
  });
});

// btns Cards Details

const btn_burger_details = document.querySelectorAll(".btn-burger-details");
const btn_Chicken_Crispy_details = document.querySelectorAll(
  ".btn-Chicken-Crispy-details",
);
const btn_pizza_details = document.querySelectorAll(".btn-pizza-details");
const btn_grilled_steak_details = document.querySelectorAll(
  ".btn-Grilled-Steak-details",
);
const btn_grilled_salamon_details = document.querySelectorAll(
  ".btn-Grilled-Salamon-details",
);
const btn_Spaghetti_Bolognes_details = document.querySelectorAll(
  ".btn-Spaghetti-Bolognes-details",
);
const btn_Lava_Cake_details = document.querySelectorAll(
  ".btn-Lava-Cake-details",
);
const btn_Chocolate_Brownie_details = document.querySelectorAll(
  ".btn-Chocolate-Brownie-details",
);
const btn_Mango_Juice_details = document.querySelectorAll(
  ".btn-Mango-Juice-details",
);
const btn_Strawberry_Milkshake_details = document.querySelectorAll(
  ".btn-Strawberry-Milkshake-details",
);

// Cards Details

const burger_details = document.querySelectorAll(".burger-details");
const crispy_chiken_details = document.querySelectorAll(
  ".crispy-chiken-details",
);
const italian_pizza_details = document.querySelectorAll(
  ".italian-pizza-details",
);
const grilled_steak_details = document.querySelectorAll(
  ".grilled-steak-details",
);
const grilled_salamon_details = document.querySelectorAll(
  ".grilled-salamon-details",
);
const pasta_details = document.querySelectorAll(".pasta-details");
const lava_cake_details = document.querySelectorAll(".lava-cake-details");
const chocolate_brownie_details = document.querySelectorAll(
  ".chocolate-brownie-details",
);
const mango_juice_details = document.querySelectorAll(".mango-juice-details");
const strawberry_milkshake_details = document.querySelectorAll(
  ".strawberry-milkshake-details",
);

const card_details = document.querySelectorAll(".card-details");
const dark_site = document.querySelectorAll(".dark-site");
const close_card_details = document.querySelectorAll(".close-card-details");

close_card_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    card_details.forEach((details) => {
      details.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_burger_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    burger_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Chicken_Crispy_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    crispy_chiken_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_pizza_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    italian_pizza_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_grilled_steak_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    grilled_steak_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_grilled_salamon_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    grilled_salamon_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Spaghetti_Bolognes_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    pasta_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Lava_Cake_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    lava_cake_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Chocolate_Brownie_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    chocolate_brownie_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Mango_Juice_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    mango_juice_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_Strawberry_Milkshake_details.forEach((btn) => {
  btn.addEventListener("click", () => {
    strawberry_milkshake_details.forEach((details) => {
      details.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

const btn_book_table_now = document.querySelectorAll(".btn-book-table-now");
const check_booking = document.querySelectorAll(".check-booking");

btn_book_table_now.forEach((btn) => {
  btn.form.addEventListener("submit", (event) => {
    event.preventDefault();
    check_booking.forEach((check) => {
      check.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

const btn_yes = document.querySelectorAll(".yes");
const btn_no = document.querySelectorAll(".no");
const booking_checked_yes = document.querySelectorAll(".booking-checked-yes");
const booking_checked_no = document.querySelectorAll(".booking-checked-no");

btn_no.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_no.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

btn_yes.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_yes.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.add("active");
      dark_site.forEach((dark) => {
        dark.classList.add("active");
      });
    });
  });
});

const btn_close_booking_checked = document.querySelectorAll(
  ".close-booking-checked-btn",
);
const btn_closing_booking_checked = document.querySelectorAll(
  ".btn-closing-booking-checked",
);

btn_close_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_yes.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_closing_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_yes.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_close_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_no.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

btn_closing_booking_checked.forEach((btn) => {
  btn.addEventListener("click", () => {
    booking_checked_no.forEach((check) => {
      check_booking.forEach((check) => {
        check.classList.remove("active");
      });
      check.classList.remove("active");
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    });
  });
});

const btn_send_message_contact = document.querySelectorAll(
  ".btn-send-message-contact",
);
const textarea_contact = document.querySelector(".textarea-contact");
const inputs_contact_text = document.querySelector(".input-contact-text");
const inputs_contact_email = document.querySelector(".input-contact-email");

btn_send_message_contact.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (
      textarea_contact.value.trim() === "" ||
      textarea_contact.value.length < 4 ||
      inputs_contact_text.value.trim() === "" ||
      inputs_contact_text.value.length < 4 ||
      inputs_contact_email.value.trim() === "" ||
      inputs_contact_email.value.length < 4 
    ) {
      booking_checked_yes.forEach((check) => {
        check.classList.remove("active");
      });
      dark_site.forEach((dark) => {
        dark.classList.remove("active");
      });
    } else {
      booking_checked_yes.forEach((check) => {
        if (!check.classList.contains("active")) {
          check.classList.add("active");
        }
      });
      dark_site.forEach((dark) => {
        if (!dark.classList.contains("active")) {
          dark.classList.add("active");
        }
      });
    }
  });
});