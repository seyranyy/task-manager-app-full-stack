package com.seyran.taskmanager.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration//Marks this class as a Spring configuration class.
public class WebConfig implements WebMvcConfigurer {
//Allows us to customize Spring MVC settings.
    @Value("${app.cors.allowed-origins}")//Reads the allowed origins value from application properties.
    private String[] allowedOrigins;

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")//Applies the CORS configuration to all endpoints.
                .allowedOrigins(allowedOrigins)// Uses the allowed frontend origins from configuration.
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")//Defines which HTTP methods are allowed for cross-origin requests.
                .allowedHeaders("*");
    }
}

