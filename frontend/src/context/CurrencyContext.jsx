import { createContext, useState, useEffect } from "react"

export const CurrencyContext = createContext()

const CURRENCIES = {
  KSH: { code: "KSH", symbol: "Ksh", name: "Kenyan Shilling" },
  USD: { code: "USD", symbol: "$", name: "US Dollar" },
  EUR: { code: "EUR", symbol: "€", name: "Euro" },
  DKK: { code: "DKK", symbol: "kr", name: "Danish Krone" },
  NOK: { code: "NOK", symbol: "kr", name: "Norwegian Krone" },
  SEK: { code: "SEK", symbol: "kr", name: "Swedish Krona" },
}

// Exchange rates relative to KSH
const EXCHANGE_RATES = {
  KSH: 1,
  USD: 0.00775, // 1 KSH = approximately 0.00775 USD
  EUR: 0.00715, // 1 KSH = approximately 0.00715 EUR
  DKK: 0.0534,  // 1 KSH = approximately 0.0534 DKK
  NOK: 0.0783,  // 1 KSH = approximately 0.0783 NOK
  SEK: 0.0740,  // 1 KSH = approximately 0.0740 SEK
}

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(() => {
    const savedCurrency = localStorage.getItem("selectedCurrency")
    return CURRENCIES[savedCurrency] ? savedCurrency : "KSH"
  })

  useEffect(() => {
    localStorage.setItem("selectedCurrency", currency)
  }, [currency])

  const convertPrice = (priceInKsh, targetCurrency = currency) => {
    if (!priceInKsh) return 0
    const rate = EXCHANGE_RATES[targetCurrency] ?? EXCHANGE_RATES.KSH
    return (priceInKsh * rate).toFixed(2)
  }

  const formatPrice = (priceInKsh, targetCurrency = currency) => {
    const selectedCurrency = CURRENCIES[targetCurrency] ? targetCurrency : "KSH"
    const convertedPrice = convertPrice(priceInKsh, selectedCurrency)
    const symbol = CURRENCIES[selectedCurrency].symbol

    if (selectedCurrency === "KSH") {
      return `${symbol} ${parseInt(convertedPrice).toLocaleString()}`
    }
    return `${symbol} ${parseFloat(convertedPrice).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`
  }

  const changeCurrency = (newCurrency) => {
    if (CURRENCIES[newCurrency]) {
      setCurrency(newCurrency)
    }
  }

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        changeCurrency,
        convertPrice,
        formatPrice,
        currencies: Object.values(CURRENCIES),
        EXCHANGE_RATES,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  )
}
