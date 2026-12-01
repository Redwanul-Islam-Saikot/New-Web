export interface WeatherData {
  city: string;
  temp: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
  isManualOverride?: boolean; // অ্যাডমিন ম্যানুয়ালি ডাটা দিলে এটি true হবে
}

export async function fetchLiveWeather(city: string): Promise<WeatherData | null> {
  const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city
      )}&units=metric&appid=${apiKey}`,
      { next: { revalidate: 300 } } // প্রতি ৫ মিনিট পরপর ক্যাশ আপডেট হবে
    );

    if (!res.ok) return null;

    const data = await res.json();
    return {
      city: data.name,
      temp: Math.round(data.main.temp),
      condition: data.weather[0].main,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon,
      isManualOverride: false,
    };
  } catch (error) {
    console.error("Weather fetch error:", error);
    return null;
  }
}