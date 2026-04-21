package com.horizonstudio.repository;

import com.horizonstudio.model.Service;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ServiceRepository extends JpaRepository<Service, Long> {
    List<Service> findAllByOrderByDisplayOrderAsc();
}
