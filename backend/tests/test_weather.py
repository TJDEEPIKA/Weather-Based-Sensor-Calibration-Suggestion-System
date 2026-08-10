import pytest
from app.utils.weather_codes import parse_weather_code
from app.utils.validators import validate_coordinates
from fastapi import HTTPException

def test_weather_code_parsing():
    assert parse_weather_code(0)["is_storm"] is False
    assert parse_weather_code(63)["description"] == "Moderate rain"
    assert parse_weather_code(95)["is_storm"] is True

def test_coordinate_validation():
    validate_coordinates(13.0827, 80.2707) # Valid
    
    with pytest.raises(HTTPException):
        validate_coordinates(100.0, 80.2707) # Invalid Lat
        
    with pytest.raises(HTTPException):
        validate_coordinates(13.0827, -200.0) # Invalid Lon
