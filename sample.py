def calculate_final_price(price: float, discount_percent: float) -> float:
    """Return the final price after applying a percentage discount to a total."""
    discount_amount = price * (discount_percent / 100)
    final_price = price - discount_amount
    return round(final_price, 2)
