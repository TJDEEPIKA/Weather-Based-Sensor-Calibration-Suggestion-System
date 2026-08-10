def parse_weather_code(code: int) -> dict:
    """
    Parses Open-Meteo WMO weather code into human readable description and storm flag.
    """
    mapping = {
        0: ("Clear sky", False),
        1: ("Mainly clear", False),
        2: ("Partly cloudy", False),
        3: ("Overcast", False),
        45: ("Foggy", False),
        48: ("Depositing rime fog", False),
        51: ("Light drizzle", False),
        53: ("Moderate drizzle", False),
        55: ("Dense drizzle", False),
        56: ("Light freezing drizzle", False),
        57: ("Dense freezing drizzle", False),
        61: ("Slight rain", False),
        63: ("Moderate rain", False),
        65: ("Heavy rain", False),
        66: ("Light freezing rain", False),
        67: ("Heavy freezing rain", False),
        71: ("Slight snow fall", False),
        73: ("Moderate snow fall", False),
        75: ("Heavy snow fall", False),
        77: ("Snow grains", False),
        80: ("Slight rain showers", False),
        81: ("Moderate rain showers", False),
        82: ("Violent rain showers", False),
        85: ("Slight snow showers", False),
        86: ("Heavy snow showers", False),
        95: ("Thunderstorm", True),
        96: ("Thunderstorm with slight hail", True),
        99: ("Thunderstorm with heavy hail", True)
    }

    if code in mapping:
        description, is_storm = mapping[code]
    elif code > 90:
        description, is_storm = ("Severe Thunderstorm", True)
    else:
        description, is_storm = ("Cloudy", False)

    return {
        "code": code,
        "description": description,
        "is_storm": is_storm
    }
