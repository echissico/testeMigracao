package gov.cedsif;

import java.io.IOException;

import javax.servlet.FilterChain;
import javax.servlet.ServletException;
import javax.servlet.http.Cookie;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class RequestFilter extends OncePerRequestFilter {

	private static final String COOKIE_MRNT_API = "mrntApiUrl";
	 
	  @Value("${mrnt.api-url}")
	  private String mrntApiUrl;
	  
	
	  
	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {

	    response.addCookie(new Cookie(COOKIE_MRNT_API, mrntApiUrl));
	    
	    filterChain.doFilter(request, response);
	}

}
