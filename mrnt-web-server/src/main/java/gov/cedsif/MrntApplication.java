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
public class MrntApplication extends SpringBootServletInitializer {

		public static void main(String[] args) {
			SpringApplication.run(MrntApplication.class, args);
		}
		
		protected SpringApplicationBuilder configure(SpringApplicationBuilder builder) {

			return builder.sources(MrntApplication.class);
		}

		@RequestMapping("/mrnt")
		public String healthCheck() {
			return "MRNT API WORKING FINE";
		}
}
