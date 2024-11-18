package gov.cedsif;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.EnableAutoConfiguration;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.web.servlet.support.SpringBootServletInitializer;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@EnableAsync
@EnableAutoConfiguration
@RestController
public class PortalApplication extends SpringBootServletInitializer {

		public static void main(String[] args) {
			SpringApplication.run(PortalApplication.class, args);
		}
		
		protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {

			return builder.sources(PortalApplication.class);
		}

		@RequestMapping("/portal")
		public String healthCheck() {
			return "Portal PPSE API WORKING FINE";
		}
}
