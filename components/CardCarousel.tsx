import { CARD_HEIGHT, CARD_WIDTH } from "@/constants/cards";
import React, { useContext, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { AppContext } from "./liquid-glass/AppContext";
import { EmptyCard } from "./live-coding/banking-cards/EmptyCard";
import { FilledCard } from "./live-coding/banking-cards/FilledCard";

type Card = {
  id: number;
  number: string;
  balance: string;
  color: string;
};

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const SPACING = 0;

const CardCarousel = () => {
  const [cards, setCards] = useState<Card[]>([
    {
      id: 1,
      number: "**** 4242",
      balance: "12 450 ₴",
      color: "#667eea",
    },
    {
      id: 2,
      number: "**** 8888",
      balance: "5 320 ₴",
      color: "#f093fb",
    },
    {
      id: 3,
      number: "**** 1234",
      balance: "28 900 ₴",
      color: "#4facfe",
    },
  ]);

  const { activeIndex, setActiveIndex } = useContext(AppContext)!;
  const translateX = useRef(new Animated.Value(-0)).current;

  const animateToIndex = (index: number) => {
    setActiveIndex(index);
    Animated.spring(translateX, {
      toValue: -index * (CARD_WIDTH + SPACING),
      useNativeDriver: true,
      tension: 50,
      friction: 8,
    }).start();
  };

  const handleCardPress = (index: number) => {
    if (index !== activeIndex) animateToIndex(index);
  };

  const handleAddCard = () => {
    const newCard: Card = {
      id: Date.now(),
      number: `**** ${Math.floor(1000 + Math.random() * 9000)}`,
      balance: "0 ₴",
      color: `hsl(${Math.floor(Math.random() * 360)},70%,60%)`,
    };
    setCards([...cards, newCard]);
    setTimeout(() => animateToIndex(cards.length), 100);
  };

  const currentBalance =
    activeIndex < cards.length ? cards[activeIndex].balance : "";

  return (
    <View style={{ height: 280 }}>
      <View style={styles.balanceContainer}>
        <Text style={styles.balanceAmount}>{currentBalance}</Text>
      </View>

      <View style={styles.carouselContainer}>
        <Animated.View
          style={[
            styles.cardWrapper,
            {
              transform: [
                {
                  translateX: Animated.add(
                    translateX,
                    (SCREEN_WIDTH - CARD_WIDTH) / 2,
                  ),
                },
              ],
            },
          ]}
        >
          {cards.map((card, index) => {
            const isActive = index === activeIndex;
            return (
              <FilledCard
                key={index}
                onPress={() => handleCardPress(index)}
                active={isActive}
                {...card}
              />
            );
          })}
          <EmptyCard
            active={activeIndex === cards.length}
            onPress={
              activeIndex === cards.length
                ? handleAddCard
                : () => handleCardPress(cards.length)
            }
          />
        </Animated.View>
      </View>

      <View style={styles.indicators}>
        {[...cards, { id: "add" }].map((card, index) => (
          <TouchableOpacity
            key={card.id}
            onPress={() => handleCardPress(index)}
            style={[
              styles.indicator,
              activeIndex === index && styles.indicatorActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  balanceContainer: { marginBottom: 20, alignItems: "center" },
  balanceAmount: { fontSize: 42, fontWeight: "600", color: "#fafafaff" },
  carouselContainer: { height: 180 },
  cardWrapper: { flexDirection: "row", alignItems: "center", marginLeft: -16 },
  cardTouchable: {
    marginRight: SPACING,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 20,
    padding: 24,
    justifyContent: "space-between",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  cardType: { fontSize: 12, fontWeight: "600", color: "rgba(255,255,255,0.9)" },
  cardChip: {
    width: 40,
    height: 30,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 6,
  },
  cardFooter: { gap: 6 },
  cardNumberLabel: { fontSize: 12, color: "rgba(255,255,255,0.8)" },
  cardNumber: {
    fontSize: 22,
    fontWeight: "600",
    color: "white",
    letterSpacing: 2,
  },
  addButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#667eea",
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 5,
    marginBottom: 12,
  },
  addButtonText: { fontSize: 32, color: "white", fontWeight: "600" },
  addCardText: {
    fontSize: 16,
    marginTop: 30,
    marginBottom: -20,
    fontWeight: "600",
    color: "white",
  },
  indicators: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#d2d2d7",
  },
  indicatorActive: { width: 24, backgroundColor: "#667eea" },
});

export default CardCarousel;
