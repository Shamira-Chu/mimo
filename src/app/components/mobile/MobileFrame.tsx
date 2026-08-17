import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { MobileSplash } from "./MobileSplash";
import { MobileHome } from "./MobileHome";
import { MobileDetail } from "./MobileDetail";
import { MobileCart } from "./MobileCart";
import { MobilePayment } from "./MobilePayment";
import { MobileTracking } from "./MobileTracking";
import { MobileProfile } from "./MobileProfile";
import { FLAVORS } from "../../data/flavors";
import { Screen } from "../../data/types";

export function MobileFrame() {
  const {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQty,
    removeFromCart,
    profile,
    setProfile,
    orderHistory,
    confirmOrder,
  } = useApp();

  const [screen, setScreen] = useState<Screen>("home");
  const [selectedId, setSelectedId] = useState<number>(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<any>("todos");

  const filteredFlavors = FLAVORS.filter((f) => {
    const matchCat = category === "todos" || f.category === category;
    const matchSearch =
      search === "" ||
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.tagline.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const selectedFlavor = FLAVORS.find((f) => f.id === selectedId) ?? FLAVORS[0];

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "var(--background)",
      }}
    >
      {/* Mobile Screens */}
      {screen === "splash" && (
        <MobileSplash onDone={() => setScreen("home")} />
      )}

      {screen === "home" && (
        <MobileHome
          flavors={filteredFlavors}
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
          cartCount={cartCount}
          onSelectFlavor={(id) => {
            setSelectedId(id);
            setScreen("detail");
          }}
          onOpenCart={() => setScreen("cart")}
          profile={profile}
          onOpenProfile={() => setScreen("profile")}
        />
      )}

      {screen === "detail" && (
        <MobileDetail
          flavor={selectedFlavor}
          cartItem={cart.find((i) => i.flavorId === selectedId)}
          onBack={() => setScreen("home")}
          onAdd={() => addToCart(selectedId)}
          onOpenCart={() => setScreen("cart")}
          cartCount={cartCount}
        />
      )}

      {screen === "cart" && (
        <MobileCart
          cart={cart}
          flavors={FLAVORS}
          total={cartTotal}
          onBack={() => setScreen("home")}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
          onCheckout={() => setScreen("payment")}
          profile={profile}
        />
      )}

      {screen === "payment" && (
        <MobilePayment
          total={cartTotal}
          cart={cart}
          flavors={FLAVORS}
          onBack={() => setScreen("cart")}
          onConfirm={() => {
            confirmOrder("pix");
            setScreen("tracking");
          }}
        />
      )}

      {screen === "tracking" && (
        <MobileTracking
          cart={cart}
          flavors={FLAVORS}
          total={cartTotal}
          onBack={() => setScreen("home")}
          profile={profile}
        />
      )}

      {screen === "profile" && (
        <MobileProfile
          profile={profile}
          onSave={(p) => setProfile(p)}
          orderHistory={orderHistory}
          onBack={() => setScreen("home")}
        />
      )}
    </div>
  );
}
